const askAI = require("./aiService");

async function generateFollowup(question, answer, jobDescription) {

    const prompt = `
You are a technical interviewer.

Original question:
${question}

Candidate answer:
${answer}

Job description:
${jobDescription}

Generate ONE follow-up question.

Rules:
- Ask deeper about the answer
- Ask about reasoning or implementation
- Be concise

Return only the question.
`;

    const followup = await askAI(prompt);

    return followup.trim();
}

module.exports = generateFollowup;