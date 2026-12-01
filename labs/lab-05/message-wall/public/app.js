const form = document.querySelector('#message-form');
const nameInput = document.querySelector('#name');
const bodyInput = document.querySelector('#body');
const messagesElement = document.querySelector('#messages');
const statusElement = document.querySelector('#status');
const loadingElement = document.querySelector('#loading');
const countElement = document.querySelector('#char-count');

function renderMessage(message) {
  const article = document.createElement('article');
  article.className = 'message-card';
  const heading = document.createElement('h3');
  heading.textContent = message.name;
  const text = document.createElement('p');
  text.textContent = message.body;
  const time = document.createElement('time');
  time.dateTime = message.created_at;
  time.textContent = new Date(`${message.created_at}Z`).toLocaleString();
  article.append(heading, text, time);
  return article;
}

async function loadMessages() {
  loadingElement.hidden = false;
  try {
    const response = await fetch('/api/messages');
    if (!response.ok) throw new Error('Could not load messages.');
    const messages = await response.json();
    messagesElement.replaceChildren(...messages.map(renderMessage));
  } catch (error) {
    statusElement.textContent = error.message;
  } finally {
    loadingElement.hidden = true;
  }
}

bodyInput.addEventListener('input', () => {
  countElement.textContent = `${bodyInput.value.length} / 500`;
});

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  statusElement.textContent = 'Posting…';
  const payload = { name: nameInput.value.trim(), body: bodyInput.value.trim() };
  try {
    const response = await fetch('/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Could not post message.');
    messagesElement.prepend(renderMessage(result));
    form.reset();
    countElement.textContent = '0 / 500';
    statusElement.textContent = 'Your message was posted.';
  } catch (error) {
    statusElement.textContent = error.message;
  }
});

loadMessages();
