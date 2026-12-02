
const mongoose = require("mongoose");
const XLSX = require("xlsx");
const path = require("path");
require("dotenv").config({ path: __dirname + "/.env" });

const Scheme = require("./models/Scheme");

const clean = (value) => String(value ?? "").trim();

async function importSchemes() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from .env");
    }

    // Read Excel file
    const workbook = XLSX.readFile(
      path.join(__dirname, "schemes.xlsx")
    );

    const sheet = workbook.Sheets["15 Schemes"];

    if (!sheet) {
      throw new Error("Sheet '15 Schemes' not found");
    }

    const rows = XLSX.utils.sheet_to_json(sheet, {
      header: 1,
      defval: ""
    });

    // Convert Excel rows into scheme objects
    const schemes = rows.slice(1)
      .filter(row => clean(row[1]) && clean(row[4]))
      .map(row => {
        const coverage = clean(row[3]);

        return {
          name: clean(row[1]),
          hindiName: clean(row[2]),
          coverage: coverage,

          category: clean(row[4]),
          hindiCategory: clean(row[5]),

          eligibility: clean(row[6]),
          eligibilityHindi: clean(row[7]),

          ageRequirement: clean(row[8]),
          ageRequirementHindi: clean(row[9]),

          incomeRequirement: clean(row[10]),
          incomeRequirementHindi: clean(row[11]),

          categoryRequirement: clean(row[12]),
          categoryRequirementHindi: clean(row[13]),

          benefits: clean(row[14]),
          benefitsHindi: clean(row[15]),

          documents: clean(row[16]) ? [clean(row[16])] : [],
          documentsHindi: clean(row[17]) ? [clean(row[17])] : [],

          applicationProcess: clean(row[18]),
          applicationProcessHindi: clean(row[19]),

          officialLink: clean(row[20]),

          state: ["Madhya Pradesh", "Odisha"].includes(coverage)
            ? coverage
            : "All India"
        };
      });

    await mongoose.connect(process.env.MONGO_URI);

    // Insert or update without creating duplicates
    const operations = schemes.map(scheme => ({
      updateOne: {
        filter: { name: scheme.name },
        update: { $set: scheme },
        upsert: true
      }
    }));

    const result = await Scheme.bulkWrite(operations);

    console.log("Import completed successfully!");
    console.log("Schemes processed:", schemes.length);
    console.log("Inserted:", result.upsertedCount);
    console.log("Updated:", result.modifiedCount);

  } catch (error) {
    console.error("Import failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

importSchemes();
