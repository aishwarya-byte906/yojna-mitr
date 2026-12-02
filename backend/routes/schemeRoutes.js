
const express = require("express");
const router = express.Router();
const Scheme = require("../models/Scheme");

// GET all schemes + search + filters

// GET all schemes + search + filters + pagination
router.get("/", async (req, res) => {
  try {
    const { search, category, state } = req.query;

    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    let filter = {};

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { hindiName: { $regex: search, $options: "i" } },
        { category: { $regex: search, $options: "i" } },
        { hindiCategory: { $regex: search, $options: "i" } },
        { eligibility: { $regex: search, $options: "i" } },
        { eligibilityHindi: { $regex: search, $options: "i" } },
        { benefits: { $regex: search, $options: "i" } },
        { benefitsHindi: { $regex: search, $options: "i" } }
      ];
    }

    if (category) {
      filter.category = { $regex: category, $options: "i" };
    }

    if (state) {
      filter.state = { $regex: state, $options: "i" };
    }

    const totalSchemes = await Scheme.countDocuments(filter);

    const schemes = await Scheme.find(filter)
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      count: schemes.length,
      totalSchemes,
      currentPage: page,
      totalPages: Math.ceil(totalSchemes / limit),
      data: schemes
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});


// GET scheme by ID
router.get("/:id", async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: "Scheme not found"
      });
    }

    res.status(200).json({
      success: true,
      data: scheme
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid scheme ID"
    });
  }
});

// ADD new scheme
router.post("/", async (req, res) => {
  try {
    const scheme = new Scheme(req.body);
    const savedScheme = await scheme.save();

    res.status(201).json({
      success: true,
      message: "Scheme added successfully",
      data: savedScheme
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// UPDATE scheme
router.put("/:id", async (req, res) => {
  try {
    const scheme = await Scheme.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: "Scheme not found"
      });
    }

    res.json({
      success: true,
      message: "Scheme updated successfully",
      data: scheme
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// DELETE scheme
router.delete("/:id", async (req, res) => {
  try {
    const scheme = await Scheme.findByIdAndDelete(req.params.id);

    if (!scheme) {
      return res.status(404).json({
        success: false,
        message: "Scheme not found"
      });
    }

    res.json({
      success: true,
      message: "Scheme deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid scheme ID"
    });
  }
});

 
// RECOMMEND schemes based on user details
router.post("/recommend", async (req, res) => {
  try {
    const {
      state,
      category,
      age
    } = req.body;

    let filter = {};

    if (state) {
      filter.state = {
        $in: ["All India", state]
      };
    }

    if (category) {
      filter.$or = [
        { category: { $regex: category, $options: "i" } },
        { hindiCategory: { $regex: category, $options: "i" } }
      ];
    }

    let schemes = await Scheme.find(filter);

    if (age) {
      schemes = schemes.filter(scheme => {
        const ageText = (
          scheme.ageRequirement || ""
        ).toLowerCase();

        const numbers = ageText.match(/\d+/g);

        if (!numbers) return true;

        const minAge = Number(numbers[0]);
        const maxAge = Number(numbers[1]);

        if (numbers.length >= 2) {
          return age >= minAge && age <= maxAge;
        }

        return age >= minAge;
      });
    }

    res.status(200).json({
      success: true,
      count: schemes.length,
      data: schemes
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
