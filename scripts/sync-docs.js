#!/usr/bin/env node
// Copies the published docs of each mod into knowledge/<mod>/, where PrismAI
// searches them. Run after a docs update, then commit the result:
//   npm run sync-docs
//
// Install pages are left out on purpose: knowledge.md has its own per-OS
// install steps, and two versions of them would contradict each other.
const { execFileSync } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

const SOURCES = [
    { mod: "quartz", repo: "PrismMods/QuartzWebsite", dir: "docs/", url: "https://quartzz.xyz/docs/", skip: ["install.md"] },
    { mod: "topaz", repo: "PrismMods/PrismMods.github.io", dir: "docs/topaz/docs/", url: "https://prismmods.github.io/topaz/docs/", skip: ["install.md"] },
    { mod: "sapphire", repo: "PrismMods/PrismMods.github.io", dir: "docs/sapphire/docs/", url: "https://prismmods.github.io/sapphire/docs/", skip: ["install.md", "credits.md"] },
];

// Turns MkDocs markdown into plain markdown: callouts become bold lead-ins,
// ++alt+k++ becomes Alt+K, and icons, images and relative links go.
function clean(md) {
    const out = [];
    let inCallout = false;
    for (const line of md.split(/\r?\n/)) {
        const callout = line.match(/^(?:!!!|\?\?\?\+?)\s+(\w+)(?:\s+"([^"]*)")?/);
        if (callout) {
            inCallout = true;
            out.push(`**${callout[2] || callout[1][0].toUpperCase() + callout[1].slice(1)}:**`);
            continue;
        }
        if (inCallout && line.trim() !== "" && !line.startsWith("    ")) inCallout = false;
        out.push(inCallout ? line.replace(/^ {4}/, "") : line);
    }
    return out.join("\n")
        .replace(/\+\+([a-z0-9]+(?:\+[a-z0-9]+)*)\+\+/gi, (_, keys) =>
            keys.split("+").map(k => k[0].toUpperCase() + k.slice(1)).join("+"))
        .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
        .replace(/\[([^\]]+)\]\((?!https?:)[^)]*\)/g, "$1")
        .replace(/\{\s*[.:#][^}]*\}/g, "")
        .replace(/ ?:material-[a-z-]+:/g, "")
        .replace(/^\s*<\/?div[^>]*>\s*$/gm, "")
        .replace(/\n{3,}/g, "\n\n")
        .trim() + "\n";
}

function main() {
    const root = path.join(__dirname, "..", "knowledge");
    const temp = fs.mkdtempSync(path.join(os.tmpdir(), "sync-docs-"));
    try {
        for (const { mod, repo, dir, url, skip } of SOURCES) {
            // A clone rather than GitHub's API, which allows 60 calls an hour without a token.
            const clone = path.join(temp, mod);
            execFileSync("git", ["clone", "--quiet", "--depth", "1", `https://github.com/${repo}.git`, clone], { stdio: "inherit" });
            const docs = path.join(clone, dir);
            const files = fs.readdirSync(docs, { recursive: true })
                .filter(file => file.endsWith(".md") && !skip.includes(file));
            if (files.length === 0) throw new Error(`no docs found in ${repo}/${dir}`);

            fs.rmSync(path.join(root, mod), { recursive: true, force: true });
            for (const file of files) {
                const page = url + file.split(path.sep).join("/").replace(/(^|\/)index\.md$/, "$1").replace(/\.md$/, "/");
                const dest = path.join(root, mod, file);
                fs.mkdirSync(path.dirname(dest), { recursive: true });
                fs.writeFileSync(dest, `<!-- ${page} -->\n${clean(fs.readFileSync(path.join(docs, file), "utf8"))}`);
            }
            console.log(`${mod}: ${files.length} pages`);
        }
    } finally {
        fs.rmSync(temp, { recursive: true, force: true });
    }
}

if (require.main === module) main();

module.exports = { clean };
