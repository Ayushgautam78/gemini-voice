const $ = (id) => document.getElementById(id);
// button, picture, page colour, words sent to Gemini
const MOODS = [
  ['Friendly', 'friendly', '#ffd06b', 'warm, friendly, conversational'], ['Excited', 'excited', '#ffe66d', 'excited, high energy, big smile'], ['Laughing', 'laughing', '#ffb8d4', 'amused, laughing while speaking'],
  ['Whisper', 'whisper', '#c9b8fb', 'whispering, close and secretive'], ['Sad', 'sad', '#a9d6f7', 'sad, quiet, holding back tears'], ['Serious', 'warn', '#ffb3a3', 'serious, firm warning'], ['Teacher', 'explain', '#ffcfa3', 'clear and calm, explaining to a friend'],
];
const VOICES = {
  'Most popular': [['fenrir', 'Fenrir, male, excitable'], ['puck', 'Puck, male, upbeat'], ['kore', 'Kore, female, firm'], ['zephyr', 'Zephyr, female, bright'], ['sulafat', 'Sulafat, female, warm'], ['algenib', 'Algenib, male, gravelly']],
  'Indian English': [['en-in-podcaster-7', 'Male, crisp and eager (from the video)'], ['en-in-podcaster-9', 'Male, curious'], ['en-in-podcaster-1', 'Male, deep and unhurried'], ['en-in-tutor-1', 'Male, energetic and fast'], ['en-in-podcaster-11', 'Female, clear and friendly'], ['en-in-podcaster-2', 'Female, engaging'], ['en-in-podcaster-10', 'Female, crisp and eager'], ['en-in-tutor-7', 'Female, intimate']],
  'More voices': [['achernar', 'Achernar, female, soft'], ['achird', 'Achird, male, friendly'], ['algieba', 'Algieba, male, smooth'], ['alnilam', 'Alnilam, male, commanding'], ['aoede', 'Aoede, female, breezy'], ['autonoe', 'Autonoe, female, bright'], ['callirrhoe', 'Callirrhoe, female, easy-going'], ['charon', 'Charon, male, informative'], ['despina', 'Despina, female, smooth'], ['enceladus', 'Enceladus, male, breathy'], ['erinome', 'Erinome, female, clear'], ['gacrux', 'Gacrux, female, mature'], ['iapetus', 'Iapetus, male, clear'], ['laomedeia', 'Laomedeia, female, upbeat'], ['leda', 'Leda, female, youthful'], ['orus', 'Orus, male, serious'], ['pulcherrima', 'Pulcherrima, neutral, confident'], ['rasalgethi', 'Rasalgethi, male, measured'], ['sadachbia', 'Sadachbia, male, lively'], ['sadaltager', 'Sadaltager, male, knowledgeable'], ['schedar', 'Schedar, male, even'], ['umbriel', 'Umbriel, male, laid-back'], ['vindemiatrix', 'Vindemiatrix, female, gentle'], ['zubenelgenubi', 'Zubenelgenubi, male, casual']],
};
const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const look = (picture, colour) => { $('face').src = `art/${picture}.webp`; if (colour) document.body.style.background = colour; };

for (const [group, list] of Object.entries(VOICES)) $('voice').append(make('optgroup', { label: group }, ...list.map(([value, textContent]) => make('option', { value, textContent }))));
MOODS.forEach(([name, picture, colour, words], i) => {
  const radio = make('input', { type: 'radio', name: 'mood', checked: !i });
  radio.onchange = () => { $('style').value = words; look(picture, colour); };
  $('moods').append(make('label', {}, radio, make('span', { textContent: name })));
});
$('style').value = MOODS[0][3];

const say = (text, bad = false) => { $('msg').textContent = text; $('msg').className = bad ? 'bad' : ''; };
function explain(status, detail) {
  if (status === 429) return `You have used up the free clips for now. ${/retry in [\w.]+/i.exec(detail)?.[0].replace(/^r/, 'R') ?? 'Try again later'}, or switch Quality to the other option.`;
  if (status === 401 || status === 403 || /api key/i.test(detail)) return 'Google did not accept that key. Copy it again from AI Studio and check nothing is missing.';
  return `Google answered with error ${status}. ${detail}`.trim();
}

$('form').onsubmit = async (event) => {
  event.preventDefault();
  const key = $('key').value.trim(), text = $('text').value.trim(), style = $('style').value.trim(), voice = $('voice').selectedOptions[0];
  if (!key || !text || !style) return say('Fill in your key, your words and the emotion first.', true);
  if (/[^\x21-\x7e]/.test(key)) return say('That does not look like a key. Copy it again from AI Studio.', true);
  $('go').disabled = true; say('Making your voice. This can take up to a minute for a long text.');
  try {
    const answer = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
      method: 'POST', headers: { 'x-goog-api-key': key, 'Content-Type': 'application/json' }, signal: AbortSignal.timeout(180000),
      body: JSON.stringify({
        model: $('model').value,
        input: [{ type: 'user_input', content: [{ type: 'text', text, annotations: [{ type: 'speech_metadata', style }] }] }],
        response_format: { type: 'audio' }, generation_config: { speech_config: [{ voice: voice.value }] },
      }),
    });
    const data = await answer.json().catch(() => ({}));
    if (!answer.ok) throw new Error(explain(answer.status, [data].flat()[0]?.error?.message ?? ''));
    const audio = (data.steps ?? []).flatMap((s) => s.content ?? []).filter((c) => c.type === 'audio').pop()?.data;
    if (!audio) throw new Error('Google sent back no audio. Try different words.');
    const url = URL.createObjectURL(new Blob([Uint8Array.from(atob(audio), (c) => c.charCodeAt(0))], { type: 'audio/wav' }));
    const player = make('audio', { controls: true, src: url });
    $('list').prepend(make('li', {}, make('p', { textContent: `${text.length > 90 ? text.slice(0, 90) + '…' : text} (${voice.textContent})` }), player, make('a', { href: url, download: 'voice.wav', textContent: 'Download voice.wav' })));
    $('takes').hidden = false; say('Done! Your clip is below.'); player.play().catch(() => {});
  } catch (e) {
    say(e.name === 'TimeoutError' ? 'Google took too long. Try again.' : e instanceof TypeError ? 'Could not reach Google. Check your internet connection.' : e.message, true);
  } finally { $('go').disabled = false; }
};
