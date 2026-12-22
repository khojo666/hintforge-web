// Optional local AI feedback through the visitor's own Ollama. The curated hints never depend on it.
const OLLAMA = 'http://127.0.0.1:11434';

function aiPrompt(problem, openedHints) {
  return `You are a DSA interview coach. Reply with one short question (at most 40 words) that helps the student test or fix their own idea.
Never give the algorithm, code or the final answer. If the idea is wrong, ask about a small input that breaks it.
If the message is not about this problem, ask what they have tried so far.
Problem: ${problem.question}
Example: ${problem.example}
Hints the student has already read: ${openedHints.length ? openedHints.join(' ') : 'none'}`;
}

async function listModels() {
  const res = await fetch(`${OLLAMA}/api/tags`);
  if (!res.ok) throw new Error(`Ollama replied ${res.status}`);
  return (await res.json()).models.map(m => m.name);
}

async function askOllama(model, problem, openedHints, attempt, signal) {
  const res = await fetch(`${OLLAMA}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify({
      model,
      stream: false,
      options: { temperature: 0.2, num_predict: 120 },
      messages: [
        { role: 'system', content: aiPrompt(problem, openedHints) },
        { role: 'user', content: attempt }
      ]
    })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || `Ollama replied ${res.status}`);
  return data.message.content.trim();
}

function addAiPanel(problem) {
  const panel = document.createElement('details');
  panel.id = 'ai';
  panel.innerHTML = `<summary>Check my idea · local AI (experimental)</summary>
    <p id="ai-status" role="status">Uses Ollama on this computer. Your text is not sent to a HintForge server.</p>
    <button class="primary" id="ai-connect">Connect to Ollama</button>
    <form id="ai-form" hidden>
      <select id="ai-model" aria-label="Model"></select>
      <textarea id="ai-text" rows="4" maxlength="1500" required aria-label="Your idea" placeholder="What would you try first?"></textarea>
      <button class="primary" id="ai-send">Ask</button>
      <p id="ai-reply" aria-live="polite"></p>
    </form>`;
  $('#next').before(panel);

  const status = $('#ai-status'), form = $('#ai-form'), model = $('#ai-model'), reply = $('#ai-reply');

  $('#ai-connect').onclick = async () => {
    status.textContent = 'Connecting…';
    try {
      const names = await listModels();
      if (!names.length) { status.textContent = 'Ollama is running but has no models. Run: ollama pull qwen2.5:1.5b'; return; }
      model.replaceChildren(...names.map(n => new Option(n)));
      try { const last = localStorage.getItem('hf-model'); if (names.includes(last)) model.value = last; } catch {}
      status.textContent = 'Connected. AI replies can be wrong, so trust the hints above first.';
      $('#ai-connect').hidden = true;
      form.hidden = false;
    } catch {
      status.textContent = `Could not reach Ollama. Check that it is running, that it allows ${location.origin}, and that this browser may access local apps.`;
    }
  };

  form.onsubmit = async e => {
    e.preventDefault();
    const send = $('#ai-send');
    const opened = [...document.querySelectorAll('article details:not(#ai)')]
      .flatMap((d, i) => d.open ? [problem.hints[i]] : []);
    try { localStorage.setItem('hf-model', model.value); } catch {}
    send.disabled = true;
    reply.textContent = 'Thinking…';
    try {
      // textContent, never innerHTML: model output is untrusted.
      reply.textContent = await askOllama(model.value, problem, opened, $('#ai-text').value, AbortSignal.timeout(90000));
    } catch (err) {
      reply.textContent = err.name === 'TimeoutError' ? 'The model took too long. Try a smaller one.' : `No reply: ${err.message}`;
    } finally {
      send.disabled = false;
    }
  };
}
