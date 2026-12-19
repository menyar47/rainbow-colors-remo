import math
import os
import struct
import wave

SAMPLE_RATE = 44100
BPM = 120
BEAT_SEC = 60.0 / BPM  # 0.5 sec per beat = 15 frames at 30 fps
EPISODE_DURATION = 15.0  # 30 beats = 450 frames
NUM_SAMPLES_EP = int(SAMPLE_RATE * EPISODE_DURATION)

NOTES = {
    "C3": 130.81, "D3": 146.83, "E3": 164.81, "F3": 174.61, "G3": 196.00, "A3": 220.00, "B3": 246.94,
    "C4": 261.63, "D4": 293.66, "E4": 329.63, "F4": 349.23, "G4": 392.00, "A4": 440.00, "B4": 493.88,
    "C5": 523.25, "D5": 587.33, "E5": 659.25, "F5": 698.46, "G5": 783.99, "A5": 880.00, "B5": 987.77,
    "C6": 1046.50,
}


def clamp(v: float, lo: float = -1.0, hi: float = 1.0) -> float:
    return lo if v < lo else hi if v > hi else v


def add_marimba_note(buf_l, buf_r, start_beat, dur_beats, freq, amp=0.22, pan=0.0):
    start = int(start_beat * BEAT_SEC * SAMPLE_RATE)
    length = int(dur_beats * BEAT_SEC * SAMPLE_RATE)
    gain_l = math.cos((pan + 1.0) * math.pi / 4.0)
    gain_r = math.sin((pan + 1.0) * math.pi / 4.0)
    for i in range(length):
        idx = start + i
        if idx >= len(buf_l):
            break
        t = i / SAMPLE_RATE
        attack = min(1.0, t / 0.008)
        decay = math.exp(-t * 5.2)
        env = attack * decay
        s = (
            math.sin(2.0 * math.pi * freq * t)
            + 0.25 * math.sin(2.0 * math.pi * freq * 2.0 * t) * math.exp(-t * 9.0)
            + 0.08 * math.sin(2.0 * math.pi * freq * 3.0 * t) * math.exp(-t * 14.0)
        )
        val = s * env * amp
        buf_l[idx] += val * gain_l
        buf_r[idx] += val * gain_r


def add_bass_note(buf_l, buf_r, start_beat, dur_beats, freq, amp=0.20):
    start = int(start_beat * BEAT_SEC * SAMPLE_RATE)
    length = int(dur_beats * BEAT_SEC * SAMPLE_RATE)
    for i in range(length):
        idx = start + i
        if idx >= len(buf_l):
            break
        t = i / SAMPLE_RATE
        attack = min(1.0, t / 0.015)
        decay = math.exp(-t * 3.6)
        s = math.sin(2.0 * math.pi * freq * t) + 0.2 * math.sin(2.0 * math.pi * freq * 2.0 * t)
        val = s * attack * decay * amp
        buf_l[idx] += val * 0.707
        buf_r[idx] += val * 0.707


def add_soft_chime(buf_l, buf_r, start_beat, freq, amp=0.14, pan=0.0):
    start = int(start_beat * BEAT_SEC * SAMPLE_RATE)
    length = int(0.85 * SAMPLE_RATE)
    gain_l = math.cos((pan + 1.0) * math.pi / 4.0)
    gain_r = math.sin((pan + 1.0) * math.pi / 4.0)
    for i in range(length):
        idx = start + i
        if idx >= len(buf_l):
            break
        t = i / SAMPLE_RATE
        env = min(1.0, t / 0.004) * math.exp(-t * 4.5)
        s = math.sin(2.0 * math.pi * freq * t) + 0.3 * math.sin(2.0 * math.pi * freq * 2.01 * t)
        val = s * env * amp
        buf_l[idx] += val * gain_l
        buf_r[idx] += val * gain_r


def add_pop_perc(buf_l, buf_r, start_beat, amp=0.10):
    start = int(start_beat * BEAT_SEC * SAMPLE_RATE)
    length = int(0.08 * SAMPLE_RATE)
    for i in range(length):
        idx = start + i
        if idx >= len(buf_l):
            break
        t = i / SAMPLE_RATE
        env = math.exp(-t * 48.0)
        freq = 160.0 + 260.0 * math.exp(-t * 38.0)
        val = math.sin(2.0 * math.pi * freq * t) * env * amp
        buf_l[idx] += val * 0.707
        buf_r[idx] += val * 0.707


def add_shaker(buf_l, buf_r, start_beat, amp=0.035):
    start = int(start_beat * BEAT_SEC * SAMPLE_RATE)
    length = int(0.045 * SAMPLE_RATE)
    for i in range(length):
        idx = start + i
        if idx >= len(buf_l):
            break
        env = math.sin(math.pi * i / length)
        n = math.sin((i + 1) * 12.9898 + start * 0.01) * 43758.5453
        noise = (n - math.floor(n)) * 2.0 - 1.0
        val = noise * env * amp
        buf_l[idx] += val * 0.8
        buf_r[idx] += val * 0.6


def render_episode(melody_events, bass_events, chime_beats, rainbow_draw_beat, out_path, arp_notes=None):
    buf_l = [0.0] * NUM_SAMPLES_EP
    buf_r = [0.0] * NUM_SAMPLES_EP

    for b in range(30):
        if b % 2 == 0:
            add_pop_perc(buf_l, buf_r, b, amp=0.085)
        else:
            add_shaker(buf_l, buf_r, b, amp=0.03)
        add_shaker(buf_l, buf_r, b + 0.5, amp=0.02)

    for (beat, dur, note, amp, pan) in melody_events:
        add_marimba_note(buf_l, buf_r, beat, dur, NOTES[note], amp=amp, pan=pan)

    for (beat, dur, note, amp) in bass_events:
        add_bass_note(buf_l, buf_r, beat, dur, NOTES[note], amp=amp)

    for (beat, note, pan) in chime_beats:
        add_soft_chime(buf_l, buf_r, beat, NOTES[note], amp=0.13, pan=pan)

    arp = arp_notes or ["C5", "E5", "G5", "C6"]
    for i, note in enumerate(arp):
        add_soft_chime(buf_l, buf_r, rainbow_draw_beat + i * 0.55, NOTES[note], amp=0.11, pan=-0.45 + i * 0.3)

    # Gentle head/tail fade (30 ms) for click-free concatenation
    fade_len = int(0.03 * SAMPLE_RATE)
    for i in range(fade_len):
        k = i / fade_len
        buf_l[i] *= k
        buf_r[i] *= k
        buf_l[-1 - i] *= k
        buf_r[-1 - i] *= k

    write_wav(out_path, buf_l, buf_r)
    return buf_l, buf_r


def write_wav(path, buf_l, buf_r):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with wave.open(path, "w") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        frames = bytearray()
        for l, r in zip(buf_l, buf_r):
            sl = int(clamp(l * 0.85, -0.98, 0.98) * 32767.0)
            sr = int(clamp(r * 0.85, -0.98, 0.98) * 32767.0)
            frames += struct.pack("<hh", sl, sr)
        wf.writeframes(frames)


def main():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out_dir = os.path.join(base_dir, "public", "audio")

    # Episode 1: RED
    ep1_melody = [
        (0.5, 0.9, "C5", 0.24, -0.15), (1.5, 0.9, "E5", 0.24, 0.15),
        (2.5, 0.8, "G5", 0.25, 0.0), (3.5, 0.8, "E5", 0.22, -0.1), (4.5, 1.3, "G5", 0.25, 0.1),
        (6.0, 0.8, "G5", 0.23, -0.2), (7.0, 0.6, "A5", 0.22, 0.0), (7.6, 0.6, "G5", 0.22, 0.1),
        (8.3, 0.8, "E5", 0.22, 0.2), (9.2, 0.7, "F5", 0.22, -0.15), (10.0, 0.7, "E5", 0.21, 0.0),
        (10.8, 0.8, "D5", 0.21, 0.15), (11.7, 0.7, "E5", 0.22, -0.1), (12.5, 0.7, "C5", 0.22, 0.0),
        (13.3, 0.8, "D5", 0.22, 0.1), (14.2, 1.5, "E5", 0.24, 0.0),
        (16.0, 0.9, "C5", 0.25, -0.2), (17.0, 0.9, "E5", 0.25, 0.0), (18.0, 0.9, "G5", 0.26, 0.2),
        (19.0, 0.8, "A5", 0.25, 0.1), (20.0, 1.0, "G5", 0.25, -0.1),
        (21.2, 0.9, "E5", 0.24, 0.0), (22.2, 1.4, "C5", 0.25, 0.0),
        (24.0, 0.8, "D5", 0.23, -0.15), (25.0, 0.8, "F5", 0.23, 0.05),
        (26.0, 0.8, "G5", 0.24, 0.15), (27.0, 0.8, "A5", 0.25, 0.2), (28.0, 1.6, "G5", 0.26, 0.25),
    ]
    ep1_bass = [
        (0, 1.8, "C3", 0.20), (2, 1.8, "G3", 0.18), (4, 1.8, "C3", 0.20),
        (6, 1.8, "C3", 0.19), (8, 1.8, "F3", 0.19), (10, 1.8, "G3", 0.19), (12, 1.8, "C3", 0.19), (14, 1.8, "G3", 0.18),
        (16, 1.8, "C3", 0.21), (18, 1.8, "F3", 0.20), (20, 1.8, "G3", 0.20), (22, 1.8, "C3", 0.21),
        (24, 1.8, "F3", 0.19), (26, 1.8, "G3", 0.20), (28, 1.8, "C3", 0.20),
    ]

    # Episode 2: ORANGE
    ep2_melody = [
        (0.5, 0.9, "D5", 0.24, 0.2), (1.5, 0.9, "F5", 0.24, 0.1),
        (2.5, 0.8, "A5", 0.25, 0.0), (3.5, 0.8, "F5", 0.22, -0.1), (4.5, 1.3, "A5", 0.25, 0.1),
        (6.0, 0.8, "G5", 0.23, -0.15), (7.0, 0.6, "F5", 0.22, 0.0), (7.7, 0.6, "E5", 0.22, 0.15),
        (8.5, 0.8, "G5", 0.23, 0.2), (9.5, 0.7, "A5", 0.23, -0.1), (10.3, 0.7, "G5", 0.22, 0.0),
        (11.1, 0.8, "F5", 0.22, 0.15), (12.0, 0.7, "E5", 0.22, -0.1), (12.8, 0.7, "D5", 0.22, 0.0),
        (13.6, 0.8, "E5", 0.23, 0.1), (14.5, 1.3, "G5", 0.24, 0.0),
        (16.0, 0.9, "E5", 0.25, -0.2), (17.0, 0.9, "G5", 0.25, 0.0), (18.0, 0.9, "A5", 0.26, 0.2),
        (19.0, 0.8, "G5", 0.25, 0.1), (20.0, 1.0, "F5", 0.25, -0.1),
        (21.2, 0.9, "E5", 0.24, 0.0), (22.2, 1.4, "D5", 0.25, 0.0),
        (24.0, 0.8, "E5", 0.23, -0.1), (25.0, 0.8, "G5", 0.24, 0.05),
        (26.0, 0.8, "A5", 0.25, 0.15), (27.0, 0.8, "B5", 0.25, 0.2), (28.0, 1.6, "A5", 0.26, 0.25),
    ]
    ep2_bass = [
        (0, 1.8, "F3", 0.20), (2, 1.8, "C3", 0.18), (4, 1.8, "F3", 0.20),
        (6, 1.8, "G3", 0.19), (8, 1.8, "C3", 0.19), (10, 1.8, "F3", 0.19), (12, 1.8, "G3", 0.19), (14, 1.8, "C3", 0.18),
        (16, 1.8, "F3", 0.21), (18, 1.8, "C3", 0.20), (20, 1.8, "G3", 0.20), (22, 1.8, "C3", 0.21),
        (24, 1.8, "G3", 0.19), (26, 1.8, "A3", 0.20), (28, 1.8, "G3", 0.20),
    ]

    # Episode 3: YELLOW
    ep3_melody = [
        (0.5, 0.9, "E5", 0.25, 0.25), (1.5, 0.9, "G5", 0.25, 0.1),
        (2.5, 0.8, "C6", 0.26, 0.0), (3.5, 0.8, "G5", 0.23, -0.1), (4.5, 1.3, "C6", 0.26, 0.0),
        (6.0, 0.7, "A5", 0.23, -0.2), (6.8, 0.6, "G5", 0.22, -0.1), (7.5, 0.6, "E5", 0.22, 0.0),
        (8.2, 0.8, "G5", 0.23, 0.15), (9.1, 0.7, "A5", 0.24, 0.2), (10.0, 0.7, "G5", 0.23, 0.0),
        (10.8, 0.8, "F5", 0.22, -0.15), (11.7, 0.7, "E5", 0.23, 0.0), (12.5, 0.7, "D5", 0.22, 0.1),
        (13.3, 0.8, "E5", 0.24, 0.0), (14.2, 1.5, "G5", 0.25, 0.0),
        (16.0, 0.9, "C5", 0.26, -0.35), (17.0, 0.9, "E5", 0.26, 0.0), (18.0, 0.9, "G5", 0.27, 0.35),
        (19.0, 0.8, "A5", 0.26, 0.2), (20.0, 1.0, "G5", 0.26, 0.0),
        (21.2, 0.9, "A5", 0.25, -0.1), (22.2, 1.4, "C6", 0.27, 0.0),
        (24.0, 0.7, "C5", 0.25, -0.3), (24.8, 0.7, "E5", 0.25, 0.0), (25.6, 0.7, "G5", 0.26, 0.3),
        (26.5, 0.7, "C6", 0.28, 0.0), (27.3, 0.7, "G5", 0.25, -0.1), (28.1, 1.8, "G5", 0.27, 0.1),
    ]
    ep3_bass = [
        (0, 1.8, "C3", 0.21), (2, 1.8, "G3", 0.19), (4, 1.8, "C3", 0.21),
        (6, 1.8, "F3", 0.20), (8, 1.8, "C3", 0.20), (10, 1.8, "G3", 0.20), (12, 1.8, "F3", 0.19), (14, 1.8, "G3", 0.20),
        (16, 1.8, "C3", 0.22), (18, 1.8, "F3", 0.21), (20, 1.8, "G3", 0.21), (22, 1.8, "C3", 0.22),
        (24, 1.8, "F3", 0.21), (26, 1.8, "G3", 0.22), (28, 1.8, "G3", 0.22),
    ]

    # Episode 4: GREEN (bouncy frog hop rhythm!)
    ep4_melody = [
        (0.5, 0.7, "G5", 0.24, -0.2), (1.5, 0.7, "E5", 0.23, 0.1), (2.5, 0.8, "G5", 0.25, 0.0),
        (3.5, 0.7, "A5", 0.24, 0.15), (4.5, 1.2, "B5", 0.25, 0.1),
        (6.0, 0.7, "B5", 0.23, -0.2), (6.9, 0.7, "A5", 0.22, -0.05), (7.8, 0.7, "G5", 0.23, 0.1),
        (8.7, 0.7, "E5", 0.22, 0.2), (9.6, 0.7, "G5", 0.23, 0.0), (10.5, 0.7, "A5", 0.22, -0.1),
        (11.4, 0.8, "G5", 0.22, 0.1), (12.3, 0.7, "F5", 0.22, 0.0), (13.2, 0.8, "E5", 0.23, -0.1), (14.2, 1.4, "D5", 0.24, 0.0),
        (16.0, 0.9, "C5", 0.25, -0.3), (17.0, 0.9, "E5", 0.25, -0.1), (18.0, 0.9, "G5", 0.26, 0.1),
        (19.0, 0.9, "A5", 0.26, 0.25), (20.2, 1.0, "G5", 0.25, 0.0), (21.4, 1.0, "E5", 0.24, -0.1), (22.6, 1.2, "G5", 0.25, 0.1),
        (24.0, 0.7, "A5", 0.23, -0.1), (25.0, 0.7, "B5", 0.24, 0.1), (26.0, 0.8, "C6", 0.26, 0.2), (27.2, 1.0, "B5", 0.25, 0.15), (28.4, 1.3, "A5", 0.25, 0.1),
    ]
    ep4_bass = [
        (0, 1.8, "C3", 0.20), (2, 1.8, "G3", 0.19), (4, 1.8, "A3", 0.19),
        (6, 1.8, "G3", 0.19), (8, 1.8, "C3", 0.19), (10, 1.8, "F3", 0.19), (12, 1.8, "G3", 0.19), (14, 1.8, "G3", 0.19),
        (16, 1.8, "C3", 0.21), (18, 1.8, "F3", 0.20), (20, 1.8, "G3", 0.20), (22, 1.8, "C3", 0.21),
        (24, 1.8, "F3", 0.20), (26, 1.8, "G3", 0.20), (28, 1.8, "F3", 0.20),
    ]

    # Episode 5: BLUE (breezy flowing wave feel!)
    ep5_melody = [
        (0.5, 0.9, "E5", 0.24, 0.25), (1.5, 0.9, "G5", 0.24, 0.0), (2.5, 0.9, "B5", 0.25, -0.15),
        (3.6, 0.9, "A5", 0.24, 0.1), (4.6, 1.2, "G5", 0.25, 0.2),
        (6.0, 0.7, "F5", 0.23, -0.2), (6.9, 0.7, "A5", 0.23, -0.05), (7.8, 0.8, "G5", 0.23, 0.15),
        (8.8, 0.8, "E5", 0.22, 0.2), (9.8, 0.7, "D5", 0.22, 0.0), (10.7, 0.8, "E5", 0.23, -0.1),
        (11.7, 0.8, "F5", 0.23, 0.0), (12.7, 0.8, "G5", 0.24, 0.1), (13.7, 1.5, "A5", 0.25, 0.0),
        (16.0, 0.9, "E5", 0.25, -0.2), (17.0, 0.9, "G5", 0.26, 0.0), (18.0, 0.9, "C6", 0.27, 0.2),
        (19.2, 0.9, "B5", 0.25, 0.1), (20.4, 0.9, "A5", 0.25, -0.1), (21.6, 1.6, "G5", 0.26, 0.0),
        (24.0, 0.8, "F5", 0.23, -0.15), (25.0, 0.8, "A5", 0.24, 0.0), (26.0, 0.8, "B5", 0.25, 0.15), (27.2, 1.8, "A5", 0.26, 0.2),
    ]
    ep5_bass = [
        (0, 1.8, "C3", 0.20), (2, 1.8, "G3", 0.19), (4, 1.8, "C3", 0.20),
        (6, 1.8, "F3", 0.19), (8, 1.8, "C3", 0.19), (10, 1.8, "G3", 0.19), (12, 1.8, "A3", 0.19), (14, 1.8, "F3", 0.19),
        (16, 1.8, "C3", 0.21), (18, 1.8, "G3", 0.20), (20, 1.8, "F3", 0.20), (22, 1.8, "G3", 0.21),
        (24, 1.8, "D3", 0.19), (26, 1.8, "G3", 0.20), (28, 1.8, "A3", 0.20),
    ]

    # Episode 6: INDIGO (twinkling starry lullaby-bounce!)
    ep6_melody = [
        (0.5, 0.9, "A5", 0.23, -0.2), (1.5, 0.9, "G5", 0.23, 0.0), (2.5, 0.9, "E5", 0.24, 0.2),
        (3.5, 0.8, "G5", 0.24, 0.1), (4.5, 1.3, "A5", 0.25, -0.1),
        (6.0, 0.7, "E5", 0.22, -0.2), (6.9, 0.7, "G5", 0.22, 0.0), (7.8, 0.8, "A5", 0.23, 0.2),
        (8.8, 0.8, "B5", 0.23, 0.1), (9.8, 0.7, "A5", 0.22, -0.1), (10.7, 0.8, "G5", 0.23, 0.0),
        (11.7, 0.8, "E5", 0.22, 0.1), (12.7, 0.8, "F5", 0.23, -0.1), (13.7, 1.5, "G5", 0.24, 0.0),
        (16.0, 0.9, "F5", 0.24, -0.2), (17.0, 0.9, "A5", 0.25, 0.0), (18.0, 0.9, "C6", 0.27, 0.2),
        (19.2, 0.9, "B5", 0.25, 0.1), (20.4, 0.9, "G5", 0.25, -0.1), (21.6, 1.6, "A5", 0.26, 0.0),
        (24.0, 0.8, "G5", 0.23, -0.15), (25.0, 0.8, "A5", 0.24, 0.0), (26.0, 0.8, "B5", 0.25, 0.15), (27.2, 1.8, "C6", 0.27, 0.2),
    ]
    ep6_bass = [
        (0, 1.8, "A3", 0.19), (2, 1.8, "G3", 0.18), (4, 1.8, "F3", 0.19),
        (6, 1.8, "C3", 0.19), (8, 1.8, "G3", 0.19), (10, 1.8, "A3", 0.19), (12, 1.8, "F3", 0.19), (14, 1.8, "G3", 0.19),
        (16, 1.8, "F3", 0.20), (18, 1.8, "C3", 0.20), (20, 1.8, "G3", 0.20), (22, 1.8, "A3", 0.21),
        (24, 1.8, "G3", 0.20), (26, 1.8, "G3", 0.21), (28, 1.8, "C3", 0.21),
    ]

    # Episode 7: VIOLET (Grand 7-color rainbow finale!)
    ep7_melody = [
        (0.5, 0.8, "G5", 0.25, -0.25), (1.4, 0.8, "A5", 0.25, 0.0), (2.3, 0.8, "B5", 0.26, 0.25),
        (3.2, 0.9, "C6", 0.28, 0.0), (4.3, 1.4, "C6", 0.27, 0.1),
        (6.0, 0.7, "A5", 0.24, -0.2), (6.9, 0.7, "G5", 0.23, -0.05), (7.8, 0.7, "F5", 0.23, 0.1),
        (8.7, 0.7, "E5", 0.23, 0.2), (9.6, 0.7, "G5", 0.24, 0.0), (10.5, 0.7, "A5", 0.24, -0.1),
        (11.4, 0.8, "B5", 0.24, 0.1), (12.3, 0.8, "A5", 0.24, 0.0), (13.3, 1.6, "G5", 0.26, 0.0),
        # 7 colors ascending in order!
        (16.0, 0.85, "C5", 0.26, -0.55), (17.0, 0.85, "D5", 0.26, -0.37), (18.0, 0.85, "E5", 0.27, -0.18),
        (19.0, 0.85, "F5", 0.27, 0.0), (20.0, 0.85, "G5", 0.28, 0.18), (21.0, 0.85, "A5", 0.28, 0.37),
        (22.0, 1.4, "C6", 0.30, 0.55),
        # Joyful finale cadence!
        (24.0, 0.7, "C5", 0.25, -0.3), (24.8, 0.7, "E5", 0.25, -0.1), (25.6, 0.7, "G5", 0.26, 0.1),
        (26.4, 0.7, "B5", 0.27, 0.2), (27.3, 0.7, "G5", 0.25, 0.0), (28.1, 1.9, "C6", 0.32, 0.0),
    ]
    ep7_bass = [
        (0, 1.8, "C3", 0.21), (2, 1.8, "G3", 0.20), (4, 1.8, "C3", 0.22),
        (6, 1.8, "F3", 0.20), (8, 1.8, "C3", 0.20), (10, 1.8, "F3", 0.20), (12, 1.8, "G3", 0.21), (14, 1.8, "G3", 0.21),
        (16, 1.8, "C3", 0.22), (18, 1.8, "E3", 0.22), (20, 1.8, "F3", 0.22), (22, 1.8, "G3", 0.23),
        (24, 1.8, "F3", 0.22), (26, 1.8, "G3", 0.23), (28, 1.9, "C3", 0.26),
    ]

    l1, r1 = render_episode(ep1_melody, ep1_bass, [(6.5, "C6", -0.5), (9.5, "E5", 0.0), (12.5, "G5", 0.5)], 16.0, os.path.join(out_dir, "rainbow-01-red.wav"))
    l2, r2 = render_episode(ep2_melody, ep2_bass, [(6.5, "D5", -0.5), (9.5, "G5", 0.0), (12.5, "B5", 0.5)], 16.0, os.path.join(out_dir, "rainbow-02-orange.wav"))
    l3, r3 = render_episode(ep3_melody, ep3_bass, [(6.5, "E5", -0.5), (9.5, "A5", 0.0), (12.5, "C6", 0.5)], 16.0, os.path.join(out_dir, "rainbow-03-yellow.wav"))
    l4, r4 = render_episode(ep4_melody, ep4_bass, [(6.5, "G5", -0.5), (9.5, "B5", 0.0), (12.5, "D5", 0.5)], 16.0, os.path.join(out_dir, "rainbow-04-green.wav"), ["G4", "B4", "D5", "G5"])
    l5, r5 = render_episode(ep5_melody, ep5_bass, [(6.5, "A5", -0.5), (9.5, "C6", 0.0), (12.5, "E5", 0.5)], 16.0, os.path.join(out_dir, "rainbow-05-blue.wav"), ["E5", "G5", "B5", "C6"])
    l6, r6 = render_episode(ep6_melody, ep6_bass, [(6.5, "F5", -0.5), (9.5, "A5", 0.0), (12.5, "C6", 0.5)], 16.0, os.path.join(out_dir, "rainbow-06-indigo.wav"), ["F4", "A4", "C5", "F5"])
    l7, r7 = render_episode(ep7_melody, ep7_bass, [(6.5, "B5", -0.5), (9.5, "D5", 0.0), (12.5, "G5", 0.5)], 16.0, os.path.join(out_dir, "rainbow-07-violet.wav"), ["C5", "E5", "G5", "B5", "C6"])

    write_wav(os.path.join(out_dir, "rainbow-full-45s.wav"), l1 + l2 + l3, r1 + r2 + r3)
    write_wav(
        os.path.join(out_dir, "rainbow-full-105s.wav"),
        l1 + l2 + l3 + l4 + l5 + l6 + l7,
        r1 + r2 + r3 + r4 + r5 + r6 + r7,
    )
    print("Generated all 7 episode WAVs + 45s + 105s seamless master tracks in", out_dir)


if __name__ == "__main__":
    main()
