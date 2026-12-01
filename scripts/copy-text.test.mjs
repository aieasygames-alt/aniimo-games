import test from "node:test";
import assert from "node:assert/strict";
import { copyText } from "../src/lib/copy-text.js";
test("copy waits for confirmation before success and preserves the payload", async () => {
 let resolve; let received;
 const pending = copyText("https://aniimo.games/team-builder/?ids=somniwing", { writeText(text) { received = text; return new Promise(done => { resolve = done; }); } });
 let settled = false; pending.then(() => { settled = true; });
 await Promise.resolve(); assert.equal(settled, false);
 resolve(); assert.equal(await pending, true); assert.match(received, /ids=somniwing$/);
});
test("copy rejection, synchronous error and missing API allow manual fallback", async () => {
 for (const clipboard of [undefined, {}, { writeText() { throw Error("blocked"); } }, { async writeText() { throw Error("denied"); } }]) assert.equal(await copyText("report", clipboard), false);
});
