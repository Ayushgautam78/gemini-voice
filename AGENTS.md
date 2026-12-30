# Instructions for coding agents

Your job is to set up this project so the person can make a voice file. They keep their API key to themselves.

## The key

- Never ask the person to paste their Gemini API key into the chat.
- Never read, print, log, save or commit a key. Do not put it in a file, a command or an environment variable.
- Do not run `voice.ps1` yourself. It asks for the key, so the person runs it in their own terminal and pastes the key there. The key shows only as stars.
- If a key does appear in the chat, tell the person to delete it at https://aistudio.google.com/apikey and create a new one.

## What to do

1. Copy `voice.ps1` into a folder the person chooses.
2. Ask what the voice should say, how it should feel and which voice they want. Edit only the first three lines: `$text`, `$style` and `$voice`. Double any `"` inside the text.
3. Give them this command to run themselves, in that folder:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\voice.ps1
   ```

4. The clip is saved as `voice.wav` in the same folder. Each run replaces the last one.

`voice.ps1` needs Windows. On a Mac or Linux, send the person to the website: https://ayushgautam78.github.io/gemini-voice/
