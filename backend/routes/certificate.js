const mongoose = require("mongoose");

const certificateSchema = new mongoose.Schema(
  {
    originalName: {
      type: String,
      required: true
    },

    fileName: String,
    filePath: String,
    fileType: String,
    fileSize: Number,

    extractedText: {
      type: String,
      default: ""
    },

    extractedDetails: {
      candidateName: { type: String, default: "" },
      registerNumber: { type: String, default: "" },
      examYear: { type: String, default: "" },
      totalMarks: { type: String, default: "" },
      percentage: { type: String, default: "" }
    },

    qrVerification: {
      detected: {
        type: Boolean,
        default: false
      },

      qrData: {
        type: String,
        default: ""
      },

      status: {
        type: String,
        default: "NOT_SCANNED"
      }
    },

    status: {
      type: String,
      default: "PENDING"
    },

    uploadedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Prevent Mongoose OverwriteModelError
module.exports =
  mongoose.models.Certificate ||
  mongoose.model("Certificate", certificateSchema);