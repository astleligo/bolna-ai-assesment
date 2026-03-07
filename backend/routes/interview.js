const express = require("express");
const router = express.Router();

const Interview = require("../models/Interview");
const Job = require("../models/Job");

const generateQuestions = require("../services/generateQuestions");
const generateFollowup = require("../services/generateFollowup");
const evaluateInterview = require("../services/evaluateInterview");

router.post("/start", async (req, res) => {

    const { jobId, candidateId } = req.body;

    try {

        const job = await Job.findById(jobId);

        const questions = await generateQuestions(
            job.description,
            job.skills
        );

        const interview = new Interview({
            jobId,
            candidateId,
            questions,
            currentQuestion: 0
        });

        await interview.save();

        res.json({
            interviewId: interview._id,
            question: questions[0]
        });

    } catch (error) {

        console.error(error);
        res.status(500).json({ error: "Failed to start interview" });

    }

});

router.post("/answer", async (req, res) => {

    const { interviewId, answer } = req.body;

    const interview = await Interview.findById(interviewId);

    if (!interview) {
        return res.status(404).json({ error: "Interview not found" });
    }

    const question =
        interview.conversation.length > 0
            ? interview.conversation[interview.conversation.length - 1].question
            : interview.questions[interview.currentQuestion];

    interview.conversation.push({
        question,
        answer,
        followUp: interview.followUpCount > 0
    });

    const job = await Job.findById(interview.jobId);

    if (interview.followUpCount < 2) {

        const followup = await generateFollowup(
            question,
            answer,
            job.description
        );

        interview.followUpCount += 1;

        await interview.save();

        return res.json({
            type: "followup",
            question: followup
        });

    } else {

        interview.followUpCount = 0;
        interview.currentQuestion += 1;

        if (interview.currentQuestion >= interview.questions.length) {

            interview.status = "completed";

            const evaluation = await evaluateInterview(
                job.description,
                interview.conversation
            );

            interview.score = evaluation.score;
            interview.strengths = evaluation.strengths;
            interview.weaknesses = evaluation.weaknesses;
            interview.recommendation = evaluation.recommendation;

            await interview.save();

            return res.json({
                type: "completed",
                evaluation
            });
        }

        const nextQuestion =
            interview.questions[interview.currentQuestion];

        await interview.save();

        return res.json({
            type: "question",
            question: nextQuestion
        });

    }

});


router.get("/candidate/:candidateId", async (req, res) => {
    try {
        const interviews = await Interview.find({ candidateId: req.params.candidateId })
            .populate("jobId")
            .sort({ createdAt: -1 });
        res.json(interviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/recruiter/:recruiterId", async (req, res) => {
    try {
        // Find jobs by this recruiter
        const jobs = await Job.find({ recruiterId: req.params.recruiterId });
        const jobIds = jobs.map(job => job._id);

        const interviews = await Interview.find({ jobId: { $in: jobIds } })
            .populate("jobId")
            .populate("candidateId", "name email")
            .sort({ createdAt: -1 });
        res.json(interviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/:id", async (req, res) => {
    try {
        const interview = await Interview.findById(req.params.id)
            .populate("jobId")
            .populate("candidateId", "name email");
        if (!interview) {
            return res.status(404).json({ message: "Interview not found" });
        }
        res.json(interview);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
