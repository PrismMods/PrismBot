const fs = require("fs");
const path = require("path");

// The knowledge base is far too big to send with every question, and small
// free models answer worse the more unrelated text they get. So it is split
// into sections, and each question gets only the ones that match it.
//
// Matching is BM25 (word overlap, rare words count more), so there is no
// service to run and nothing to rebuild when the text changes. The glossary in
// knowledge.md maps Korean words and other spellings to the sections' terms.
// ponytail: keyword search; move to embeddings if questions that share no word
// with their section keep going unanswered after adding glossary entries.

const MAX_SECTIONS = 6;
const MAX_CHARS = 9000; // about 2,300 tokens of sections per question
const SPLIT_CHARS = 2500; // text longer than this is split at its next heading level
const MIN_SHARE = 0.4; // drop sections scoring under this share of the best one
const HEADING_WEIGHT = 3;
const TITLE_BONUS = 1; // repeats in a text stop counting after a few; a word in the title says what it is about
const PREVIOUS_WEIGHT = 0.4; // how much the last question counts in a follow-up
const MOD_NAME_WEIGHT = 0.3; // a mod's name picks its sections, and is in most of them
const DEFAULT_MOD = "quartz"; // what a question that names no mod is about
const K1 = 1.2;
const B = 0.5;

const STOPWORDS = new Set((
    "a an and any are arent as at be but by can cannot cant could couldnt did didnt do does doesnt dont for from " +
    "get got has have how i if im in is isnt it its just like me my no not of on or please so that the their them " +
    "then there they this to up use using want was wasnt what when where which who why will with wont would you " +
    "your").split(" "));

const HANGUL = /[가-힣]/;

function tokenize(text) {
    return (text.toLowerCase().replace(/['’]/g, "").match(/[a-z0-9]+|[가-힣]+/g) || [])
        .filter(word => !STOPWORDS.has(word))
        .map(stem);
}

// Folds word forms together: install, installs, installing, installed.
function stem(word) {
    const cut = word.replace(/(ings?|ed|es|s|e)$/, "");
    return cut.length >= 3 ? cut : word;
}

// Splits markdown into { heads, text }, where heads is the path of headings
// above the text. It starts at "#" and goes a level deeper only where the text
// is still long, so a short page or topic stays whole. "#" in code is ignored.
function splitSections(md, level = 1, parents = []) {
    const sections = [];
    let heads = parents;
    let body = [];
    let fenced = false;
    const flush = () => {
        const text = body.join("\n").trim();
        body = [];
        if (!text) return;
        if (text.length > SPLIT_CHARS && level < 3) sections.push(...splitSections(text, level + 1, heads));
        else sections.push({ heads, text });
    };
    for (const line of md.split(/\r?\n/)) {
        if (/^\s*```/.test(line)) fenced = !fenced;
        const heading = !fenced && line.match(/^(#{1,3}) +(.+)/);
        if (heading && heading[1].length === level) {
            flush();
            heads = [...parents, heading[2].trim()];
        } else {
            body.push(line);
        }
    }
    flush();
    return sections;
}

// "English term: korean / other spelling" lines. The term's words are added to
// a question that contains one of its spellings.
function parseGlossary(text) {
    return text.split("\n")
        .map(line => line.match(/^([^:]+): (.+)$/))
        .filter(Boolean)
        .map(([, term, names]) => ({
            tokens: tokenize(term),
            // Korean glues particles onto words and is loose about spaces, so it
            // matches anywhere in the text; other spellings match whole words.
            matchers: names.split(" / ").map(name => HANGUL.test(name)
                ? { korean: squash(name) }
                : { words: ` ${plain(name)} ` }),
        }));
}

const squash = text => text.toLowerCase().replace(/\s+/g, "");
const plain = text => text.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9가-힣]+/g, " ").trim();

class Knowledge {
    // pages: [{ mod, url, md }]. The page with "# Always" and "# Glossary" is knowledge.md.
    constructor(pages) {
        this.always = "";
        this.glossary = "";
        this.aliases = [];
        this.sections = [];
        for (const { mod, url, md } of pages) {
            for (const { heads, text } of splitSections(md.replace(/<!--[\s\S]*?-->/g, ""))) {
                if (heads[0] === "Always") {
                    this.always += `${heads[1] ? `## ${heads[1]}\n` : ""}${text}\n\n`;
                } else if (heads[0] === "Glossary") {
                    this.glossary = text;
                    this.aliases = parseGlossary(text);
                } else {
                    this.#add(mod, url, heads, text);
                }
            }
        }
        this.mods = new Set(this.sections.map(s => s.mod).filter(Boolean));
        this.averageLength = this.sections.reduce((sum, s) => sum + s.length, 0) / (this.sections.length || 1);
        this.documentCounts = new Map();
        for (const s of this.sections) {
            for (const word of s.counts.keys()) {
                this.documentCounts.set(word, (this.documentCounts.get(word) || 0) + 1);
            }
        }
    }

    #add(folder, url, heads, text) {
        // knowledge.md covers several mods: there the first heading starts with
        // the mod's name, or with "General" for what belongs to none.
        const name = (folder || heads[0]).split(" ")[0].toLowerCase();
        const mod = name === "general" ? "" : name;
        let title = heads.join(" > ");
        if (folder && !title.toLowerCase().startsWith(folder)) title = `${folder[0].toUpperCase()}${folder.slice(1)} > ${title}`;

        const counts = new Map();
        const count = (words, weight) => words.forEach(w => counts.set(w, (counts.get(w) || 0) + weight));
        const words = tokenize(text);
        count(words, 1);
        const titleWords = new Set(tokenize(title));
        count(titleWords, HEADING_WEIGHT);
        (text.match(/^#+ .+/gm) || []).forEach(line => count(tokenize(line), HEADING_WEIGHT - 1));
        this.sections.push({ mod, title, titleWords, url, text, counts, length: words.length });
    }

    // The question's words, plus the glossary terms its spellings stand for.
    #words(question) {
        const words = new Set(tokenize(question));
        const korean = squash(question);
        const spaced = ` ${plain(question)} `;
        for (const { tokens, matchers } of this.aliases) {
            if (matchers.some(m => m.korean ? korean.includes(m.korean) : spaced.includes(m.words))) {
                tokens.forEach(t => words.add(t));
            }
        }
        return words;
    }

    // The sections that answer the question, best first. `previous` is the
    // user's last question, so "and on mac?" still finds what it is about.
    search(question, previous = "") {
        const weights = new Map();
        const before = this.#words(previous);
        const now = this.#words(question);
        before.forEach(w => weights.set(w, PREVIOUS_WEIGHT));
        now.forEach(w => weights.set(w, 1));

        const modsIn = words => [...this.mods].filter(mod => words.has(stem(mod)));
        let mods = modsIn(now);
        if (mods.length === 0) mods = modsIn(before);
        const named = mods.length > 0;
        if (!named) mods = [DEFAULT_MOD];
        const share = mod => (mod === "" || mods.includes(mod) ? 1 : named ? 0.4 : 0.75);
        this.mods.forEach(mod => weights.has(stem(mod)) && weights.set(stem(mod), MOD_NAME_WEIGHT));

        const ranked = this.sections
            .map(s => ({ s, score: this.#score(s, weights) * share(s.mod) }))
            .filter(r => r.score > 0)
            .sort((a, b) => b.score - a.score);

        const found = [];
        let chars = 0;
        for (const { s, score } of ranked) {
            if (found.length === MAX_SECTIONS || score < ranked[0].score * MIN_SHARE) break;
            if (found.length > 0 && chars + s.text.length > MAX_CHARS) continue;
            found.push(s);
            chars += s.text.length;
        }
        return found;
    }

    #score(section, weights) {
        const norm = K1 * (1 - B + B * section.length / this.averageLength);
        let score = 0;
        for (const [word, weight] of weights) {
            const n = section.counts.get(word);
            if (!n) continue;
            const having = this.documentCounts.get(word);
            const idf = Math.log(1 + (this.sections.length - having + 0.5) / (having + 0.5));
            score += weight * idf * (n * (K1 + 1) / (n + norm) + (section.titleWords.has(word) ? TITLE_BONUS : 0));
        }
        return score;
    }

    // The knowledge-base text to put in front of the model for this question.
    contextFor(question, previous = "") {
        if (this.sections.length === 0 && !this.always) return "";
        const found = this.search(question, previous);
        const parts = [this.always.trim()];
        if (HANGUL.test(question) && this.glossary) parts.push(`## Glossary\n${this.glossary}`);
        parts.push(found.length === 0
            ? "No section of the knowledge base matches this question."
            : "Sections that match this question, best match first:\n\n" + found
                .map(s => `### ${s.title}${s.url ? `\nPage: ${s.url}` : ""}\n${s.text}`)
                .join("\n\n"));
        return parts.join("\n\n");
    }
}

// Reads knowledge.md plus the docs synced into docsDir/<mod>/. Both are optional.
function loadKnowledge(file, docsDir) {
    const pages = [];
    if (fs.existsSync(file)) pages.push({ mod: "", url: "", md: fs.readFileSync(file, "utf8") });
    if (fs.existsSync(docsDir)) {
        for (const name of fs.readdirSync(docsDir, { recursive: true }).sort()) {
            if (!name.endsWith(".md")) continue;
            const md = fs.readFileSync(path.join(docsDir, name), "utf8");
            pages.push({ mod: name.split(path.sep)[0], url: md.match(/^<!-- (\S+) -->/)?.[1] || "", md });
        }
    }
    return new Knowledge(pages);
}

module.exports = { Knowledge, loadKnowledge, splitSections };
