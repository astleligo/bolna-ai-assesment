const express = require("express");

const Job = require("../models/Job");

const router = express.Router();

router.post("/create", async (req, res) => {
    try {
        const job = new Job(req.body);
        await job.save();
        res.status(201).json(job);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/", async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/recruiter/:recruiterId", async (req, res) => {
    try {
        const jobs = await Job.find({ recruiterId: req.params.recruiterId }).sort({ createdAt: -1 });
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


module.exports = router;
