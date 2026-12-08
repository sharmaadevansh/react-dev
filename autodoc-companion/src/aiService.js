/**
 * AI-powered explanation service using Gemini API
 */
async function generateAiExplanation(code, fileName, apiKey) {
  if (!apiKey || apiKey.trim() === '') {
    return null;
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

  const prompt = `
You are a friendly, expert programming tutor.
The user is currently writing code in a file named "${fileName}".
Here is their current code:

\`\`\`
${code}
\`\`\`

Generate a clear, educational, and concise Markdown study guide specifically explaining:
1. What this code does in plain English.
2. The core programming concepts, hooks, or language features used.
3. Common pitfalls or bugs a beginner might introduce with this pattern.
4. One quick tip or best practice to improve it.

Format the output cleanly in GitHub Markdown with headings, bullet points, and code snippets.
`;

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      })
    });

    if (!response.ok) {
      console.warn(`Gemini API returned status ${response.status}: ${response.statusText}`);
      return null;
    }

    const data = await response.json();
    const generatedText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return generatedText || null;
  } catch (err) {
    console.error('Error generating AI documentation:', err);
    return null;
  }
}

module.exports = {
  generateAiExplanation
};
