chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'analyzeReviews') {
    chrome.storage.local.get(['openaiApiKey'], async (result) => {
      const apiKey = result.openaiApiKey;
      if (!apiKey) {
        sendResponse({ error: 'Missing API Key' });
        return;
      }

      try {
        const prompt = `You are a brutally honest shopping assistant. Read these product reviews. Ignore generic "great product" comments. Focus on specific, recurring pros and cons.
Format your response exactly like this:
**True Verdict:** [1 sentence brutally honest summary]
**Pros:**
- [pro 1]
- [pro 2]
**Cons:**
- [con 1]
- [con 2]

Reviews:
${request.reviews.join('\n\n')}`;

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.3
          })
        });

        const data = await response.json();
        if (data.error) throw new Error(data.error.message);

        const summary = data.choices[0].message.content.trim();
        sendResponse({ summary });
      } catch (err) {
        sendResponse({ error: err.message });
      }
    });

    return true;
  }
});
