const API_KEY = "AIzaSyBQzspnMDzSSZjtzNV44tjS5TyBgBdoGr8";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

function generateContent() {
  const category = document.getElementById("category").value;
  const type = document.getElementById("type").value;
  const tone = document.getElementById("tone").value;
  const keywords = document.getElementById("keywords").value;
  const description = document.getElementById("description").value;
  const cta = document.getElementById("cta").value;
  const wordCount = document.getElementById("wordCount").value;

  const prompt = `
You're a skilled content writer.

Generate a detailed ${type} with a ${tone} tone.

Category: ${category}
Keywords: ${keywords}
Description: ${description}
CTA: ${cta}
Word Count: ~${wordCount}

Output format:

# Title

## Introduction

[Paragraph]

## Main Body

- Point 1
- Point 2
- ...

## Conclusion

[Final thoughts]

**Call to Action:** ${cta}

Ensure clarity and natural language.`;

  document.getElementById("output").innerHTML = "⏳ Please wait, generating...";

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      const result = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      document.getElementById("output").innerHTML =
        result || "⚠️ No content generated.";
    })
    .catch((err) => {
      console.error(err);
      document.getElementById("output").innerHTML = "❌ Something went wrong.";
    });
}

function copyText() {
  const text = document.getElementById("output").textContent;
  navigator.clipboard.writeText(text).then(() => {
    alert("✅ Content copied!");
  });
}
