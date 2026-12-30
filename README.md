# Free AI voiceovers with Gemini and your coding agent

Paste one prompt into your coding agent. It sets up Google's official voice tool, helps you pick a voice and saves your voiceover as a WAV file. You need a computer, a Google account and a coding agent.

## Use any coding agent

Any agent that can run commands on your computer should work. The video uses Claude Code.

| Agent | Get it from |
| :--- | :--- |
| Claude Code | https://claude.com/product/claude-code |
| Codex | https://github.com/openai/codex |
| Cursor | https://cursor.com |
| Google Antigravity | https://antigravity.google |
| OpenCode | https://opencode.ai |
| Freebuff | https://freebuff.com |
| DeepSeek Harness | https://github.com/deepseek-ai/deepseek-harness |

The voices are free within Google's daily limit. Your coding agent may have its own price or limits.

## 1. Paste the setup prompt

Open your agent, start a new chat, paste this and press Enter.

```text
Help me make AI voiceovers on this computer with my own free Gemini key.
Do the technical work yourself and give me one small step at a time.

1. Make a folder called Voiceovers and work there. Check whether Google's official
   gemini-api tool is installed. If not, ask me first, then install it from
   https://github.com/google-gemini/gemini-api-cli

2. Send me to https://aistudio.google.com/apikey to create a key on the Free tier.
   Never turn on billing. Then tell me to open a new terminal window myself, run
   "gemini-api auth login" and paste the key there.
   Never ask for my key in this chat, and never read or show it.
   Wait until I say "Done, it's on the Free tier".

3. Check the login with "gemini-api whoami". Ask what language and what kind of voice
   I want, search Google's voices with "gemini-api voices list" (its --help shows the
   language and gender filters), and suggest three.

4. Make one short test.wav with the voice I pick, using gemini-3.8-flash-tts.
   Show me the audio file in this chat so I can play it, and wait until I like it.

5. Then ask for my script, or help me write one. Put the acting directions in --style
   and only the spoken words in the text. Confirm the words with me before you make
   audio, because free clips are limited each day. Save every take as a new file.
```

![The setup prompt pasted into a new Claude Code chat](images/step-1-paste-prompt.png)

Keep the chat open. When the agent asks for a key, do step 2.

## 2. Get your free key

1. Open [Google AI Studio](https://aistudio.google.com/apikey) and sign in.
2. Click **Create API key** and name it `Voiceovers`.
3. Pick a project, or create one, and click **Create key**.
4. Check that it says **Free tier**. If you only see paid options, stop there.
5. Copy the key. Never show it to anyone or put it in a screenshot.

![Naming the key Voiceovers in Google AI Studio, with the project name blurred](images/step-2-create-key.png)

## 3. Connect the key

1. Open a new terminal window yourself and run:

   ```text
   gemini-api auth login
   ```

2. Paste your key and press Enter. Nothing appears while you paste. That is normal. If Ctrl+V does not paste, right-click, or use the Windows Terminal app.
3. Go back to your agent and say: `Done, it's on the Free tier.`

![The terminal waiting at "Paste your API key:"](images/step-3-connect-key.png)

**Paste the key only in that terminal, never in the chat.** The tool saves it on your computer, in the system's password store when there is one.

## 4. Pick a voice and listen

Tell the agent what you want, for example: `Find me an excited Indian male voice.` Pick one of its suggestions, then play `test.wav`.

![Claude Code suggesting three excited Indian male voices](images/step-4-pick-voice.png)

Not right? Say `make it calmer`, `make it a whisper` or `try a female voice`.

## 5. Write your script

Only have a topic? Paste this into the same chat:

```text
Ask me for my topic, audience and language. Write a 20-second voiceover in everyday
words: open with a question, explain one idea with an example, end on a line people
remember. One sentence per line. Let me edit it before you make any audio.
```

Already have a script? Copy this example and swap in your own words:

```text
Use an excited Indian male voice. Start curious, pause after the question,
then explain it like you're telling a friend. Save it as phone.wav.

Why does your phone battery die faster in winter?
Cold slows down the chemistry inside the battery.
So it looks empty, even when there's charge left.
Warm it up in your pocket, and some of it comes back!
```

You can add `<short pause>`, `<laugh>`, `<sigh>` or `<gasp>` between the words.

Each new take comes back as its own file you can play in the chat:

![A whisper take playing in the chat](images/step-5-new-take.png)

## 6. Save your voiceover

Check the words, then say: `Make the final WAV file and show me where it's saved.` Play it once and drop it into your video editor.

![Two finished WAV files in the chat](images/step-6-saved-files.png)

## If something fails

- **`gemini-api` is not recognized:** close the terminal and open a new one.
- **The key is refused:** copy it again from AI Studio. A brand-new key can need a minute.
- **You hit a limit:** free clips are limited per minute and per day. Wait and try again.

On the free tier, Google may use what you send to improve its products, so don't send anything private.

## Credit

The steps are inspired by [Rishabh's free voiceover guide](https://rishabh.click/resources/free-voiceover).
