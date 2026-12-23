// Address of the hint server in worker/. Empty it to hide the button and stop live hints.
const HINT_API = 'https://hintforge-hints.ankityadav10103.workers.dev';
const OCR = 'https://cdn.jsdelivr.net/npm/tesseract.js@7.0.0/dist/tesseract.min.js';
const OCR_HASH = 'sha384-2BQ3U3OdKOb0Uczxqr41I9UvZkzr4V9Hv8uSzMMZAlmhsFClvdZX5wi5fDCzG+tM';
let draft = '';

async function readImage(file) {
  if (!window.Tesseract) await new Promise((resolve, reject) => {
    const script = Object.assign(document.createElement('script'), { src: OCR, integrity: OCR_HASH, crossOrigin: 'anonymous', onload: resolve, onerror: reject });
    document.head.append(script);
  });
  const worker = await Tesseract.createWorker('eng');
  try { return (await worker.recognize(file)).data.text; } finally { worker.terminate(); }
}

function openAsk() {
  show(`<h2>Your own question</h2>
    <p>Paste a DSA question, or add a screenshot and check the text it finds. Hints come one at a time.</p>
    <textarea id="question" rows="8" maxlength="6000" aria-label="Your question" placeholder="Paste the full question, with an example and limits if you have them"></textarea>
    <label id="upload">Add a screenshot or text file<input type="file" accept="image/*,.txt,.md"></label>
    <div id="answers" aria-live="polite"></div>
    <p id="status" role="status"></p>
    <button class="primary" id="ask">Get the first hint</button>
    <p class="note">Screenshots are read in your browser and never uploaded. The question text goes to an AI model on Cloudflare, and HintForge does not store it. AI hints can be wrong.</p>`);
  const question = $('#question'), upload = $('#upload input'), answers = $('#answers'), status = $('#status'), ask = $('#ask');
  const names = ['Nudge', 'Strategy', 'Edge case'];
  let hints = [];
  question.value = draft;

  const busy = message => {
    status.textContent = message;
    question.readOnly = ask.disabled = upload.disabled = !!message;
  };
  const restart = () => {
    draft = question.value;
    hints = [];
    answers.replaceChildren();
    status.textContent = '';
    ask.hidden = false;
    ask.textContent = 'Get the first hint';
  };
  const addFile = async file => {
    if (!file || ask.disabled) return;
    let message = '';
    busy('Reading your file…');
    try {
      const text = file.size > 10e6 ? '' : (file.type.startsWith('image/') ? await readImage(file) : await file.text()).trim();
      if (text) {
        question.value = text.slice(0, question.maxLength);
        restart();
        message = 'Check the text above before you ask, especially numbers and symbols.';
      } else message = 'No text was found. Use a sharp screenshot under 10 MB, or paste the question.';
    } catch {
      message = 'That file could not be read. Paste the question instead.';
    }
    busy('');
    status.textContent = message;
  };

  question.oninput = restart;
  question.onpaste = e => {
    const file = e.clipboardData.files[0];
    if (file) { e.preventDefault(); addFile(file); }
  };
  upload.onchange = () => { addFile(upload.files[0]); upload.value = ''; };
  ask.onclick = async () => {
    if (question.value.trim().length < 20) { status.textContent = 'Add the full question first.'; return question.focus(); }
    let message = '';
    busy('Thinking of a hint…');
    try {
      const response = await fetch(HINT_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: question.value, hints }),
        signal: AbortSignal.timeout(45000),
      });
      const { hint, error } = await response.json();
      if (hint) {
        const title = document.createElement('h3'), text = document.createElement('p');
        title.textContent = `Hint ${hints.length + 1} · ${names[hints.length]}`;
        text.textContent = hint;
        answers.append(title, text);
        hints.push(hint);
        ask.textContent = `Get the next hint: ${names[hints.length]?.toLowerCase()}`;
        ask.hidden = hints.length === names.length;
      } else message = error;
    } catch {
      message = 'The hint server did not answer. Try again, or use the practice library.';
    }
    busy('');
    status.textContent = message;
  };
}

if (HINT_API) {
  $('#random').insertAdjacentHTML('afterend', '<button id="own">Get hints for your own question</button>');
  $('#own').onclick = openAsk;
}
