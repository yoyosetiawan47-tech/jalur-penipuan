// Normalisasi loudness ke -16 LUFS bila ada audio; jika tidak, salin saja.
import {execFileSync} from 'node:child_process'; import fs from 'node:fs';
const raw = 'out/raw.mp4', out = 'out/video.mp4';
const hasA = execFileSync('ffprobe',['-v','error','-select_streams','a','-show_entries','stream=codec_type','-of','csv=p=0',raw]).toString().trim();
if (hasA) execFileSync('ffmpeg',['-y','-i',raw,'-af','loudnorm=I=-16:TP=-1.5:LRA=11','-c:v','copy','-c:a','aac','-b:a','192k',out],{stdio:'inherit'});
else fs.copyFileSync(raw, out);
console.log('selesai:', out);
