const { test } = require("node:test");
const assert = require("node:assert");
const path = require("path");

const { loadKnowledge, splitSections } = require("./knowledge");
const { ChatHandler, renameOldInstaller } = require("./chat");
const { clean } = require("../scripts/sync-docs");

const root = path.join(__dirname, "..");
const kb = loadKnowledge(path.join(root, "knowledge.md"), path.join(root, "knowledge"));

// Real questions and the section that answers each. When the bot misses one in
// Discord, add it here, then fix it with a better heading or a glossary entry.
// [question, section it must find, how high (default 1), previous question]
const QUESTIONS = [
    ["how do i install quartz on windows", "Install Quartz on Windows"],
    ["how to install on mac", "Install Quartz on macOS"],
    ["쿼츠 뭘로 설치함?", "How to install Quartz, and which app"],
    ["what should i use to install quartz", "How to install Quartz, and which app"],
    ["how do i use neoumm", "NeoUMM", 2],
    ["install quartz with melonloader on windows", "Install Quartz.zip by hand on a Windows PC", 2],
    ["how do i install quartz", "How to install Quartz, and which app"],
    ["쿼츠 설치법", "How to install Quartz, and which app"],
    ["install quartz linux", "Install Quartz on Linux"],
    ["can i use it on steam deck", "Install Quartz on Linux"],
    ["install umm version", "Install Quartz with UnityModManager"],
    ["맥에서 쿼츠 어떻게 설치해요?", "Install Quartz on macOS"],
    ["윈도우 쿼츠 설치법", "Install Quartz on Windows"],
    ["and on linux?", "Install Quartz on Linux", 2, "how do i install quartz on mac"],
    ["맥은요?", "Install Quartz on macOS", 2, "쿼츠 설치 어떻게 해요"],
    ["app cant be opened apple cannot verify", "Install Quartz on macOS"],
    ["modlist app doesnt have install mod from file button", "NeoUMM: what it is, and older guides"],
    ["does quartz support neoumm", "NeoUMM: what it is, and older guides", 3],
    ["steam launch options", "Steam launch options"],
    ["alt k does nothing", "does not show up"],
    ["쿼츠가 안떠요", "does not show up"],
    ["quartz doesnt show up", "does not show up"],
    ["quartz isn't showing up in game", "does not show up"],
    ["mod not loading", "does not show up"],
    ["i installed it but nothing happens", "does not show up"],
    ["quartz doesn't work", "does not show up"],
    ["why cant i see quartz", "does not show up"],
    ["can i use topaz and quartz together", "Topaz install", 2],
    ["where do i put quartz.zip on windows", "Install Quartz.zip by hand on a Windows PC"],
    ["game wont start after installing melonloader", "mods broke, or the game crashes", 2],
    ["game crashes after update", "The game updated and mods broke"],
    ["how do i turn off auto update", "Update Quartz"],
    ["where are my settings saved", "Where Quartz saves settings"],
    ["nostalgia tab gone", "Nostalgia"],
    ["autodeafen not working", "Auto Deafen"],
    ["my key double presses", "Key Limiter"],
    ["채터링 막는 기능 있나요", "Key Limiter"],
    ["how do i download tuf levels", "TUF"],
    ["how to remove effects from a level", "Effect Remover"],
    ["키뷰어 위치 어떻게 바꿔요", "Reorganize", 2],
    ["how do i install topaz with melonloader", "Topaz install", 2],
    ["difference between quartz and topaz", "Topaz install"],
    ["topaz fonts", "Topaz > Fonts"],
    ["topaz menu key", "Topaz > Menu and Profiles"],
    ["how to open sapphire settings", "Sapphire > Skin and Panels > Settings Menu", 2],
    ["사파이어 설치 방법", "Sapphire install"],
    ["sapphire angle pad syntax", "Sapphire > Quick Chart and Angle Pad > Angle Pad"],
    ["hz tool", "Sapphire > Hz Tool"],
    ["camdisplay camera black on mac", "CamDisplay"],
    ["is there multiplayer", "Amethyst"],
    ["where is the game folder", "Find the game folder"],
    ["where is adofai installed", "Find the game folder"],
    ["where do i put the mods and userdata folders", "Install Quartz.zip by hand on a Windows PC", 3],
    ["what is the adofai game path on windows", "Find the game folder", 2],
    ["얼불춤 폴더 어디 있어요", "Find the game folder", 2],
    ["where do i find the log", "Where are the logs"],
    ["how do i send my log file", "Where are the logs"],
    ["로그 파일 어디있나요", "Where are the logs"],
    ["player.log location", "Where are the logs"],
    ["i cant find the appdata folder", "Open a folder from its path"],
    ["how do i unzip it", "Open a zip"],
    ["압축 어떻게 풀어요", "Open a zip"],
    ["how to open terminal on mac", "Open Terminal"],
    ["there is no version.dll only version", "A file has no .dll", 2],
    ["what is a mod loader", "What the words mean", 2],
    ["install topaz on windows melonloader", "Install UMMBridge on Windows", 3],
];

for (const [question, expected, within = 1, previous = ""] of QUESTIONS) {
    test(`finds "${expected}" for: ${question}`, () => {
        const titles = kb.search(question, previous).map(s => s.title);
        assert.ok(titles.slice(0, within).some(t => t.includes(expected)), `got ${titles.join(" | ") || "nothing"}`);
    });
}

test("sends the rules always, sections only when they match, the glossary only for Korean", () => {
    const offTopic = kb.contextFor("what is the weather");
    assert.match(offTopic, /## How to answer/);
    assert.match(offTopic, /No section of the knowledge base matches/);
    assert.doesNotMatch(offTopic, /## Glossary/);
    assert.match(kb.contextFor("키뷰어"), /## Glossary/);
});

test("never sends more than a small part of the knowledge base", () => {
    for (const [question, , , previous] of QUESTIONS) {
        assert.ok(kb.contextFor(question, previous).length < 16_000, question);
    }
});

test("the NeoUMM log is in the game folder, not in Managed", () => {
    assert.match(kb.contextFor("where is the neoumm log"), /NeoUMM log:\*\* open the game folder, then the `UnityModManager` folder/);
});

test("asked what to install with, it is told NeoUMM", () => {
    assert.match(kb.contextFor("쿼츠 뭘로 설치함?"), /Windows: \*\*NeoUMM\*\* is the easiest/);
});

test("the app NeoUMM replaced never reaches the model, not even from its memory", async () => {
    const old = "윈도우라면 **modlist.org 앱(NeoUMM)**이 제일 쉽습니다.";
    let sent;
    const db = {
        upsertUser: async () => {}, addMessage: async () => {}, countMessages: async () => 1,
        getSummary: async () => "- Installs mods with the modlist.org app",
        recentMessages: async () => [{ role: "assistant", content: old, created_at: new Date() }],
    };
    const cfg = { knowledge: kb, systemPrompt: "You are PrismAI.", shortTermLimit: 10, summaryEvery: 0 };
    const chat = new ChatHandler(cfg, { chat: async msgs => { sent = msgs; return "ok"; } }, db);
    for (const question of ["쿼츠 뭘로 설치함?", "what do i install quartz with", "which loader should i choose", "네오umm 뭐임"]) {
        await chat.generate({ author: { id: "1" }, channelId: "1" }, question, "tester");
        const seen = sent.map(m => m.content).join("\n");
        assert.doesNotMatch(seen, /modlist(?!-org\/)|모드리스트/i);
        assert.match(seen, /윈도우라면 \*\*NeoUMM\*\*이 제일 쉽습니다/);
    }
    assert.equal(renameOldInstaller("멜론로더 + modlist.org 앱이 가장 간편합니다."), "NeoUMM이 가장 간편합니다.");
    assert.equal(renameOldInstaller("[NeoUMM](https://neoumm.modlist.org)"), "[NeoUMM](https://github.com/modlist-org/NeoUMM/releases/latest)");
    assert.equal(renameOldInstaller("see https://modlist.org/mods/quartz."), "see https://github.com/modlist-org/NeoUMM/releases/latest");
});

test("a missing knowledge base gives no context instead of failing", () => {
    assert.equal(loadKnowledge("/nonexistent.md", "/nonexistent").contextFor("hi"), "");
});

test("headings inside code are not sections", () => {
    const sections = splitSections("# A\n```\n# not a heading\n```\n# B\ntext");
    assert.deepEqual(sections.map(s => s.heads), [["A"], ["B"]]);
});

test("docs markdown comes out plain", () => {
    assert.equal(
        clean('Press ++alt+k++ ![x](a.png)[menu](a.md) { .md-button }\n\n!!! warning "macOS"\n    Careful.\n\nAfter [site](https://a.b)'),
        "Press Alt+K menu \n\n**macOS:**\nCareful.\n\nAfter [site](https://a.b)\n");
});

test("a chat answer gets the sections for its question and for a recent one before it", async () => {
    let sent;
    const history = (content, minutesAgo) => [{ role: "user", content, created_at: new Date(Date.now() - minutesAgo * 60_000) }];
    const ask = async (text, recentMessages) => {
        const db = {
            upsertUser: async () => {}, getSummary: async () => "", recentMessages: async () => recentMessages,
            addMessage: async () => {}, countMessages: async () => 1,
        };
        const chat = new ChatHandler(
            { knowledge: kb, systemPrompt: "persona", shortTermLimit: 10, summaryEvery: 20 },
            { chat: async (msgs) => { sent = msgs; return "ok"; } }, db);
        await chat.generate({ author: { id: "1" }, channelId: "2" }, text, "Tester");
        return sent[1].content;
    };
    assert.match(await ask("how do i install quartz on mac", []), /Open Anyway/);
    assert.match(await ask("and on linux?", history("how do i install quartz", 5)), /Installer-linux\.tar\.gz/);
    assert.doesNotMatch(await ask("thanks", history("how do i install quartz on mac", 120)), /Open Anyway/);
});
