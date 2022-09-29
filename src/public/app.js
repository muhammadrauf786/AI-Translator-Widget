async function translateText() {
    const text = document.getElementById('inputText').value;
    const targetLang = document.getElementById('lang').value;
    const resultDiv = document.getElementById('result');
    if (!text) return;
    
    resultDiv.textContent = 'Translating...';
    
    try {
        const response = await fetch('/api/translate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text, targetLang })
        });
        const data = await response.json();
        resultDiv.textContent = data.result || data.error;
    } catch (e) {
        resultDiv.textContent = 'Error during translation.';
    }
}
