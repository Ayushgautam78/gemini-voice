# Free Gemini voices

![The host, a cartoon microphone wearing headphones](art/friendly.webp)

Make expressive AI voices with your own free Google Gemini key. There are two ways to do it:

- **On the website:** paste your key, type your words and press the button. Works on any device. **[Open the website](https://ayushgautam78.github.io/gemini-voice/)**
- **In your terminal (Windows):** follow the steps below. You don't have to write any code.

## Step 1: Get your free key

1. Open [Google AI Studio](https://aistudio.google.com/apikey) and sign in with your Google account.
2. Click **Create API key**, give it a name, and click **Create key**.
3. Check that it says **Free tier**. Open the key and copy it.

**Never show your key to anyone.** If it gets out, delete it on the same page and make a new one.

## Step 2: Save the script

1. Open **PowerShell** from the Start menu.
2. Copy this, paste it into PowerShell and press Enter. If Notepad asks to create a new file, click **Yes**.

   ```powershell
   notepad voice.ps1
   ```

3. Copy the script below, paste it into Notepad, and press **Ctrl + S**.

```powershell
$text  = "Hey! I am a Gemini voice, made right here in the terminal."
$style = "excited, friendly"
$voice = "Fenrir"

$key = [Net.NetworkCredential]::new('', (Read-Host "Paste your Gemini API key" -AsSecureString)).Password

$body = @{
  model = "gemini-3.8-flash-tts"
  input = @(@{ type = "user_input"; content = @(@{ type = "text"; text = $text
    annotations = @(@{ type = "speech_metadata"; style = $style }) }) })
  response_format = @{ type = "audio" }
  generation_config = @{ speech_config = @(@{ voice = $voice }) }
} | ConvertTo-Json -Depth 9

$answer = Invoke-RestMethod "https://generativelanguage.googleapis.com/v1beta/interactions" -Method Post `
  -Headers @{ "x-goog-api-key" = $key } -ContentType "application/json; charset=utf-8" `
  -Body ([Text.Encoding]::UTF8.GetBytes($body))

$audio = $answer.steps.content | Where-Object type -eq "audio" | Select-Object -Last 1
[IO.File]::WriteAllBytes("$PWD\voice.wav", [Convert]::FromBase64String($audio.data))
"Saved voice.wav"
```

<details>
<summary>Shortcut: download the script instead of pasting it</summary>

```powershell
irm https://raw.githubusercontent.com/Ayushgautam78/gemini-voice/main/voice.ps1 -OutFile voice.ps1
```

</details>

## Step 3: Make your voice

Go back to PowerShell and run this:

```powershell
powershell -ExecutionPolicy Bypass -File .\voice.ps1
```

It asks for your key. Paste it and press Enter. You will only see stars, because the key is hidden on purpose.

When it says `Saved voice.wav`, play your clip:

```powershell
start voice.wav
```

## Make it yours

Change the first three lines, save, and run the Step 3 command again.

| Line | What it does | Try |
| --- | --- | --- |
| `$text` | What it says, in almost any language | `Psst... do you want to hear a secret?` |
| `$style` | How it feels | `whispering, mysterious` or `sad, quiet` or `laughing, playful` |
| `$voice` | Whose voice it is | `Puck`, `Kore`, `Zephyr`, `Sulafat`, `Algenib`, `en-in-podcaster-7` |

You can also put `<laugh>`, `<sigh>`, `<gasp>` or `<short pause>` inside the text. The website lists more voices.

Each run replaces `voice.wav`, so rename the clips you want to keep.

## Use a coding agent

Send this repository's link to your coding agent and ask it to set everything up. It will find its instructions in [AGENTS.md](AGENTS.md).

**Don't share your API key with your agent.** Run the last command yourself and paste the key into your own terminal.

## If something goes wrong

| What you see | What to do |
| --- | --- |
| `429` or "Rate limit exceeded" | You have used up your free clips for now. We got 10 a day per model in December 2026. Wait, or change `gemini-3.8-flash-tts` to `gemini-3.8-flash-lite-tts`, which has its own allowance. |
| `400`, `401` or `403` | The key is wrong or incomplete. Copy it again. |
| "running scripts is disabled" | Use the full command from Step 3, including `-ExecutionPolicy Bypass`. It applies to that one run only. |
| "The argument '.\voice.ps1' ... does not exist" | PowerShell is in a different folder from the script. Do steps 2 and 3 in the same window. |

## Good to know

- Your key goes only to Google. The website has no server and doesn't save the key.
- On the free tier, Google may use what you send to improve its products, so don't send anything private.
- Prices, limits and terms can change. Check [Google's pricing page](https://ai.google.dev/gemini-api/docs/pricing) and terms before you use clips commercially.
- This project isn't made by or connected to Google.
