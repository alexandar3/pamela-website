// Builds web-sized copies of the heavy source media in /public.
//
//   npm run media
//
// The site is a static export with image optimisation turned off, so these
// pre-sized files are what the pages actually load. Sources are never touched.
//   - villa photos  → public/images/tours/villa-example/web/<n>.webp (1280w + 640w)
//   - main.mp4      → main-web.mp4     (1280w, with audio, for the case study)
//                   → main-preview.mp4 (short muted loop for tiles / hero)
//                   → main-poster.webp (first frame of the preview)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import ffmpegPath from "ffmpeg-static";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = (...p) => path.join(root, "public", ...p);
const force = process.argv.includes("--force");

async function photos() {
  const srcDir = pub("images", "tours", "villa-example");
  const outDir = path.join(srcDir, "web");
  mkdirSync(outDir, { recursive: true });
  for (const file of readdirSync(srcDir).filter((f) => f.endsWith(".jpg"))) {
    const base = path.basename(file, ".jpg");
    for (const [suffix, width] of [["", 1280], ["-640", 640]]) {
      const out = path.join(outDir, `${base}${suffix}.webp`);
      if (existsSync(out) && !force) continue;
      await sharp(path.join(srcDir, file)).resize({ width }).webp({ quality: 72 }).toFile(out);
      console.log("✓", path.relative(root, out));
    }
  }
}

function ffmpeg(args, out) {
  if (existsSync(out) && !force) return;
  execFileSync(ffmpegPath, ["-y", "-hide_banner", "-loglevel", "error", ...args, out], {
    stdio: "inherit",
  });
  console.log("✓", path.relative(root, out));
}

function videos() {
  const src = pub("videos", "main.mp4");
  ffmpeg(
    ["-i", src, "-vf", "scale=1280:-2", "-c:v", "libx264", "-crf", "26", "-preset", "slow",
      "-c:a", "aac", "-b:a", "96k", "-movflags", "+faststart"],
    pub("videos", "main-web.mp4"),
  );
  ffmpeg(
    ["-ss", "4", "-t", "12", "-i", src, "-vf", "scale=960:-2", "-an", "-c:v", "libx264",
      "-crf", "30", "-preset", "slow", "-movflags", "+faststart"],
    pub("videos", "main-preview.mp4"),
  );
  ffmpeg(
    ["-ss", "4", "-i", src, "-frames:v", "1", "-vf", "scale=1280:-2", "-c:v", "libwebp",
      "-quality", "70"],
    pub("videos", "main-poster.webp"),
  );
}

await photos();
videos();
