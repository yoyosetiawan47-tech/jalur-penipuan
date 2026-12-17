// Membaca scenes.json + durasi audio (ffprobe) -> src/timeline.json
import fs from 'node:fs'; import {execFileSync} from 'node:child_process';
const cfg = JSON.parse(fs.readFileSync('scenes.json', 'utf8'));
const fps = cfg.fps || 30, LEAD = 0.2, TAIL = 0.45;
let from = 0; const out = [];
for (const s of cfg.scenes) {
  const p = `public/audio/${s.audio}`;
  let dur = null;
  if (s.audio && fs.existsSync(p)) {
    dur = parseFloat(execFileSync('ffprobe', ['-v','error','-show_entries','format=duration','-of','csv=p=0', p]).toString());
  }
  const sec = dur != null ? LEAD + dur + (s.tail ?? TAIL) : s.fallbackSec;
  const frames = Math.max(30, Math.round(sec * fps));
  out.push({id: s.id, from, frames, hasAudio: dur != null});
  from += frames;
}
fs.writeFileSync('src/timeline.json', JSON.stringify({fps, total: from, scenes: out}, null, 1));
console.log(`timeline: ${out.length} scene, ${from} frame (${(from/fps).toFixed(1)} s), audio: ${out.filter(o=>o.hasAudio).length}/${out.length}`);
