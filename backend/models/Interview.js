const mongoose = require("mongoose");

const InterviewSchema = new mongoose.Schema({

    jobId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job"
    },

    candidateId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    questions: [String],

    conversation: [
        {
            question: String,
            answer: String,
            followUp: Boolean
        }
    ],

    currentQuestion: {
        type: Number,
        default: 0
    },

    followUpCount: {
        type: Number,
        default: 0
    },

    status: {
        type: String,
        default: "in_progress"
    },

    score: Number,
    strengths: [String],
    weaknesses: [String],
    recommendation: String

}, { timestamps: true });

module.exports = mongoose.model("Interview", InterviewSchema);