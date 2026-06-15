import mongoose from "mongoose";

const userInterviewResponsesSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },

    topic: {
      type: String,
      required: true,
    },

    timeLimit: {
      type: Number,
      required: true,
    },

    questionCount: {
      type: Number,
      required: true,
    },

    responses: [
      {
        question: {
          type: String,
          required: true,
        },

        difficulty: {
          type: String,
          enum: ["easy", "medium", "hard"],
          required: true,
        },

        userResponse: {
          type: String,
          default: "",
        },

        score: {
          type: Number,
          min: 0,
          max: 10,
          required: true,
        },

        feedback: {
          type: String,
          required: true,
        },
      },
    ],

    totalScore: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

const interviewResponseModel = mongoose.model(
  "UserInterviewResponses",
  userInterviewResponsesSchema
);

export default interviewResponseModel;