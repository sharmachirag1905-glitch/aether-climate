const answers = [
  {
    match: ['not cooling', 'warm air', 'cooling'],
    response: 'A few safe checks: confirm the thermostat is set to cool, make sure the filter is not visibly clogged, and check that the breaker has not tripped. If the unit is iced up, leaking, or still blowing warm air, turn it off and ask a qualified technician to take a look.',
  },
  {
    match: ['leak', 'water', 'dripping'],
    response: 'If water is near electrical equipment, switch the system off and keep clear. A clogged drain or condensate issue can cause leaks, but the cause needs an on-site check. Note where the water is coming from and when it appears.',
  },
  {
    match: ['noise', 'sound', 'rattle', 'buzz'],
    response: 'Turn the unit off if the noise is sudden, loud, or paired with a burning smell. Otherwise, note whether it happens at startup, while running, or when it shuts off. Loose panels and fan issues are common possibilities, but a technician would need to diagnose it.',
  },
  {
    match: ['price', 'cost', 'quote', 'estimate'],
    response: 'Repair costs depend on the equipment and diagnosis. Aether Climate has not connected pricing or an estimate service on this website, so we cannot provide a reliable quote here.',
  },
  {
    match: ['book', 'appointment', 'service', 'visit', 'order'],
    response: 'You can prepare a service request on the Order page. The form is a demo and is not connected to a booking service, so your request will not reach a technician yet.',
  },
  {
    match: ['borough', 'area', 'location', 'nyc', 'new york'],
    response: 'Aether Climate is intended for New York City service. Specific coverage areas and availability have not been confirmed on this site yet.',
  },
  {
    match: ['filter', 'maintenance', 'clean'],
    response: 'For routine upkeep, check the manufacturer’s filter instructions and replace or clean the filter as recommended. Turn the system off before accessing it, and do not open electrical panels or handle refrigerant.',
  },
];

function answerQuestion(question) {
  const normalized = question.toLowerCase();
  const match = answers.find(({ match: keywords }) => keywords.some((keyword) => normalized.includes(keyword)));
  return match?.response ?? 'I can help with basic AC troubleshooting, common symptoms, and how this site works. Try asking about warm air, a leak, unusual noise, maintenance, or a service request. I’m an FAQ assistant, not a live technician.';
}

function renderAssistant() {
  const root = document.querySelector('#assistant-root');
  if (!root) return;

  root.innerHTML = `
    <section id="assistant-widget" class="assistant-widget" aria-label="Aether Climate FAQ assistant">
      <div class="assistant-panel" id="assistant-panel" hidden>
        <div class="assistant-head">
          <span class="assistant-avatar" aria-hidden="true">A</span>
          <div><strong>Aether assistant</strong><span>Automated AC FAQs · Not a live technician</span></div>
          <button class="assistant-close" type="button" aria-label="Close assistant">×</button>
        </div>
        <div class="assistant-messages" aria-live="polite" aria-relevant="additions text">
          <div class="chat-message from-assistant">Hi there. I can help with common AC questions and how to use this site. What is happening with your system?</div>
        </div>
        <div class="assistant-quick-prompts">
          <button type="button" data-prompt="My AC isn't cooling">AC not cooling</button>
          <button type="button" data-prompt="How do I request service?">Request service</button>
        </div>
        <form class="assistant-form">
          <label class="visually-hidden" for="assistant-input">Ask an AC question</label>
          <input id="assistant-input" name="question" maxlength="280" placeholder="Ask a quick question…" autocomplete="off" required />
          <button type="submit" aria-label="Send message">↑</button>
        </form>
      </div>
      <button class="assistant-launcher" type="button" aria-expanded="false" aria-controls="assistant-panel">
        <span class="assistant-launcher-icon" aria-hidden="true">✳</span><span>Ask Aether</span>
      </button>
    </section>`;

  const widget = root.querySelector('#assistant-widget');
  const panel = root.querySelector('.assistant-panel');
  const launcher = root.querySelector('.assistant-launcher');
  const closeButton = root.querySelector('.assistant-close');
  const form = root.querySelector('.assistant-form');
  const input = root.querySelector('#assistant-input');
  const messages = root.querySelector('.assistant-messages');

  const setOpen = (open) => {
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    if (open) input.focus();
  };

  const addMessage = (text, sender) => {
    const bubble = document.createElement('div');
    bubble.className = `chat-message from-${sender}`;
    bubble.textContent = text;
    messages.append(bubble);
    messages.scrollTop = messages.scrollHeight;
  };

  launcher.addEventListener('click', () => setOpen(panel.hidden));
  closeButton.addEventListener('click', () => {
    setOpen(false);
    launcher.focus();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    addMessage(question, 'user');
    addMessage(answerQuestion(question), 'assistant');
    input.value = '';
    input.focus();
  });

  root.querySelectorAll('[data-prompt]').forEach((button) => {
    button.addEventListener('click', () => {
      input.value = button.dataset.prompt;
      form.requestSubmit();
    });
  });

  widget.addEventListener('assistant:prompt', (event) => {
    setOpen(true);
    input.value = event.detail;
    form.requestSubmit();
  });
}

renderAssistant();
