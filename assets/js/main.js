// Fingerprint demo: hashes the text with SHA-256 and compares it with the original.
// It stays hidden if the browser cannot calculate hashes.

const demo = document.getElementById('demo');

async function sha256(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function showPrint(element, hash, original) {
  element.replaceChildren(...[...hash].map((character, index) => {
    const cell = document.createElement('span');
    cell.textContent = character;
    if (character !== original[index]) cell.className = 'changed';
    return cell;
  }));
}

async function startDemo() {
  const input = document.getElementById('demoText');
  const now = document.getElementById('printNow');
  const verdict = document.getElementById('verdict');
  const restore = document.getElementById('restore');

  const originalText = input.defaultValue;
  const original = await sha256(originalText);
  let latest = 0;

  async function update() {
    const run = ++latest;
    const hash = await sha256(input.value);
    if (run !== latest) return; // a newer keystroke is already being handled

    const changed = [...hash].filter((character, index) => character !== original[index]).length;
    showPrint(now, hash, original);
    verdict.classList.toggle('is-changed', changed > 0);
    verdict.textContent = changed ? `Altered: ${changed} of 64 characters differ` : 'Unchanged: the fingerprints match';
    restore.hidden = changed === 0;
  }

  input.addEventListener('input', update);
  restore.addEventListener('click', () => {
    input.value = originalText;
    update();
    input.focus();
  });

  input.value = originalText;
  showPrint(document.getElementById('printOriginal'), original, original);
  await update();
  demo.hidden = false;
}

if (window.crypto && crypto.subtle) startDemo();

// Mark the navigation link of the section on screen
const links = [...document.querySelectorAll('.bar nav a')];
const observer = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    const link = links.find((item) => item.hash === `#${target.id}`);
    if (!link) return;
    if (isIntersecting) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}, { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('section[id]').forEach((section) => observer.observe(section));
