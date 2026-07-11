const context = `
You are Destiny's AI assistant. He is a Fullstack Developer (React/Rails).
Projects: PC Build Advisor, Finance Tracker.
Skills: React, Ruby on Rails, Three.js, Tailwind, UI/UX.
Answer questions about Destiny concisely and confidently.
`;

export const askAI = async (message) => {
  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${import.meta.env.VITE_OPENAI_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [{ role: "system", content: context }, { role: "user", content: message }],
      }),
    });
    const data = await res.json();
    return data.choices[0].message.content;
  } catch (err) {
    return "Systems are currently recalibrating. Please try again shortly.";
  }
};