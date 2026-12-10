# Reads [[voice, text, wav_path], ...] from the JSON file named in argv[1] and writes every line with VieNeu-TTS v3 Turbo
# in one of its named preset voices, without reference audio (code and weights Apache 2.0; its model card allows the audio
# in monetised content). Run by doc.js with the venv in ~/ai-models/vieneu.
import json
import os
import sys

from vieneu import Vieneu

jobs = json.load(open(sys.argv[1]))
tts = Vieneu()
for voice, text, out in jobs:
    part = out + ".part.wav"
    tts.save(tts.infer(text, voice=voice), part)
    os.replace(part, out)
    print("ok", os.path.basename(out), flush=True)
