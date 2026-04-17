const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const optimizeResume = async (resumeText, jobDescription) => {
  const prompt = `
You are an expert resume optimization assistant.

Given the candidate's resume and a job description, rewrite the resume so it becomes more ATS-friendly and better aligned to the job description.

Rules:
- Do not invent fake experience
- Do not fabricate numbers or achievements
- Keep the resume truthful
- Improve wording, clarity, and ATS keyword alignment
- Focus on technical relevance
- Return ONLY valid JSON
- Do not include markdown
- Use this exact JSON structure:

{
  "name": "",
  "contact": "",
  "summary": "",
  "skills": "",
  "experience": "",
  "projects": "",
  "education": "",
  "achievements": ""
}

Candidate Resume:
${resumeText}

Job Description:
${jobDescription}
`;

  const response = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.4,
  });

  const content = response.choices[0].message.content;
  return JSON.parse(content);
};

module.exports = { optimizeResume };