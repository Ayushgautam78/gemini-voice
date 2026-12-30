$text  = "Hey! I am a Gemini voice, made right here in the terminal."
$style = "excited, friendly"
$voice = "Fenrir"

$ErrorActionPreference = "Stop"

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
