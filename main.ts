const fs = require("fs");
const path = require("path");
const text = "SOL DAILY 06:00 UTC. 1) PULL: Helius DAS (new mints, LP changes), Birdeye price/volume, Jupiter Ultra quotes, Pyth feeds, DexScreener pairs, X search 'Solana'. 2) SCORE each token 0-100: volume 3x 24h median +30, whale transfer >$500k +20, new LP +$1M +20, social spike 5x +15, funding flip +15. 3) ACT: score >=70 -> Telegram alert + RugCheck link; 40-69 -> digest 18:00 UTC; <40 -> log only. 4) DEDUPE: same token+signal once per 6h; violent day (>5% SOL 1h) -> 15-min checks. 5) FAILSAFE: stale data >15min -> skip, retry 3x backoff, page on 3rd fail; daily cost cap $2, cache Birdeye 60s.";
if (text.length < 1 || text.length > 600) {
  throw new Error("entry length out of range");
}
if (text.trim().length === 0) { throw new Error('Entry text must not be empty or whitespace only'); }
let outDir = process.env.MAKEFUN_OUTPUT_DIR;
const botDir = process.env.MAKEFUN_BOT_DIR;
if (!outDir) {
  outDir = "/output";
} else if (!path.isAbsolute(outDir)) {
  outDir = path.join(botDir || ".", outDir);
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
const roundTrip = fs.readFileSync(path.join(outDir, "entry.txt"), "utf8");
if (roundTrip.length !== text.length) {
  throw new Error("entry.txt round-trip length mismatch");
}
process.stdout.write(text + String.fromCharCode(10));
