const askAI = require("./aiService");

async function evaluateInterview(jobDescription, conversation) {

    const prompt = `
You are a senior technical interviewer evaluating a candidate.

Job description:
${jobDescription}

Interview conversation:
${JSON.stringify(conversation)}

Evaluate the candidate and return JSON in this format:

{
  "score": number from 1 to 10,
  "strengths": ["strength1", "strength2"],
  "weaknesses": ["weakness1", "weakness2"],
  "recommendation": "Hire / Consider / Reject"
}

Do not include markdown. Return raw JSON only.
`;

    const response = await askAI(prompt);

    const cleaned = response
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    return JSON.parse(cleaned);
}

module.exports = evaluateInterview;