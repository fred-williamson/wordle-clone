(async () => {
  // Load the official Wordle lists from a public source and expose them on window.
  // These files are plain text lists (one word per line).
  try {
    const answersURL = 'https://raw.githubusercontent.com/tabatkins/wordle-list/main/wordle-answers-alphabetical.txt';
    const allowedURL = 'https://raw.githubusercontent.com/tabatkins/wordle-list/main/wordle-allowed-guesses.txt';

    const [aResp, gResp] = await Promise.all([fetch(answersURL), fetch(allowedURL)]);
    if (!aResp.ok || !gResp.ok) throw new Error('Failed to fetch word lists');

    const [aTxt, gTxt] = await Promise.all([aResp.text(), gResp.text()]);
    const ANSWERS = aTxt.split('\n').map(s => s.trim()).filter(Boolean).map(s => s.toLowerCase());
    const ALLOWED = gTxt.split('\n').map(s => s.trim()).filter(Boolean).map(s => s.toLowerCase());

    // Expose globally
    window.ANSWERS = ANSWERS;
    window.ALLOWED = ALLOWED;
    window.dispatchEvent(new Event('wordlists:loaded'));
    console.log('Word lists loaded: answers=', ANSWERS.length, 'allowed=', ALLOWED.length);
  } catch (err) {
    console.warn('Could not load official word lists:', err);
  }
})();
