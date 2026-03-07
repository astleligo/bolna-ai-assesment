const askAI = require("./aiService");

async function generateQuestions(jobDescription, skills) {

    const prompt = `
You are a senior technical interviewer.

Generate 5 interview questions for this job.

Job description:
${jobDescription}

Skills:
${skills}

Rules:
- Questions must be practical
- Questions must be different each time
- Avoid generic textbook questions

Return ONLY a JSON array.

Example:
[
"question 1",
"question 2",
"question 3"
]
`;

    const response = await askAI(prompt);

    // remove markdown formatting if present
    const cleaned = response
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    return JSON.parse(cleaned);
}

module.exports = generateQuestions;