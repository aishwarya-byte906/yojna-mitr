
const mongoose = require("mongoose");

const schemeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    hindiName: { type: String, trim: true },

    coverage: String,

    category: { type: String, required: true },
    hindiCategory: String,

    eligibility: String,
    eligibilityHindi: String,

    ageRequirement: String,
    ageRequirementHindi: String,

    incomeRequirement: String,
    incomeRequirementHindi: String,

    categoryRequirement: String,
    categoryRequirementHindi: String,

    benefits: String,
    benefitsHindi: String,

    documents: [String],
    documentsHindi: [String],

    applicationProcess: String,
    applicationProcessHindi: String,

    officialLink: String,

    state: {
      type: String,
      default: "All India"
    }
  },
  { timestamps: true }
);

schemeSchema.index({ name: "text", hindiName: "text" });
schemeSchema.index({ category: 1, state: 1 });

module.exports = mongoose.model("Scheme", schemeSchema);
