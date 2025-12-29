import os
os.environ["PYGAME_HIDE_SUPPORT_PROMPT"] = "1"
import time
import threading
import pygame
import warnings

AUDIO_FILE = r"C:\Users\kiran\OneDrive\Desktop\cursor\lyrics_on_console\konte_chuputo.mp3"
LYRICS_FILE = r"C:\Users\kiran\OneDrive\Desktop\cursor\lyrics_on_console\lyrics.txt"

CHAR_DELAY = 0.13
LINE_DELAY = 0.4

# Load lyrics
with open(LYRICS_FILE, encoding="utf-8") as f:
    lyrics = f.readlines()

def play_audio():
    pygame.mixer.init()
    pygame.mixer.music.load(AUDIO_FILE)
    pygame.mixer.music.play()

def type_lyrics():
    for line in lyrics:
        for ch in line.strip():
            print(ch, end="", flush=True)
            time.sleep(CHAR_DELAY)
        print()
        time.sleep(LINE_DELAY)

threading.Thread(target=play_audio, daemon=True).start()
type_lyrics()

