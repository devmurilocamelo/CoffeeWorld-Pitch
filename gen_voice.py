"""Generate Portuguese narration using edge-tts."""
import asyncio, json, os, sys

VOICE = "pt-BR-AntonioNeural"
LINES_PATH = sys.argv[1] if len(sys.argv) > 1 else "voices/lines.json"
OUT_DIR = sys.argv[2] if len(sys.argv) > 2 else "voices"

async def generate():
    import edge_tts
    os.makedirs(OUT_DIR, exist_ok=True)
    with open(LINES_PATH, encoding="utf-8") as f:
        lines = json.load(f)
    durations = {}
    for line in lines:
        out_path = os.path.join(OUT_DIR, f"{line['id']}.wav")
        mp3_path = os.path.join(OUT_DIR, f"{line['id']}.mp3")
        comm = edge_tts.Communicate(line["text"], line.get("voice", VOICE), rate="-5%")
        await comm.save(mp3_path)
        # Convert to wav with ffmpeg
        ffmpeg = os.environ.get("FFMPEG_PATH", "ffmpeg")
        os.system(f'"{ffmpeg}" -y -i "{mp3_path}" -ar 44100 -ac 1 "{out_path}" 2>nul')
        if os.path.exists(out_path):
            import wave
            with wave.open(out_path, "r") as w:
                dur = w.getnframes() / w.getframerate()
                durations[line["id"]] = {"dur": round(dur, 3), "t": line["t"], "text": line["text"]}
                print(f"  {line['id']}: {line['text'][:40]}... ({dur:.2f}s)")
        else:
            print(f"  {line['id']}: FAILED")
    with open(os.path.join(OUT_DIR, "dur.json"), "w", encoding="utf-8") as f:
        json.dump(durations, f, indent=2, ensure_ascii=False)
    print(f"\nDone: {len(durations)} lines generated")

asyncio.run(generate())
