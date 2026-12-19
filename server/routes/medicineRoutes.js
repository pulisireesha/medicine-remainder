const express = require("express");
const mongoose = require("mongoose");
const Medicine = require("../models/Medicine");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Protect all medicine routes with JWT authentication
router.use(authMiddleware);

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

const findOwnedMedicine = async (id, userId, res) => {
  if (!isValidObjectId(id)) {
    res.status(400).json({ message: "Invalid medicine ID." });
    return null;
  }

  const medicine = await Medicine.findById(id);
  if (!medicine) {
    res.status(404).json({ message: "Medicine not found." });
    return null;
  }

  if (medicine.user.toString() !== userId) {
    res.status(403).json({ message: "Access denied. Not your medicine record." });
    return null;
  }

  return medicine;
};

// POST /api/medicines - Add a new medicine
router.post("/", async (req, res) => {
  try {
    const { medicineName, dosage, date, time, notes, status } = req.body;

    if (!medicineName || !dosage || !date || !time) {
      return res.status(400).json({
        message: "Medicine name, dosage, date, and time are required.",
      });
    }

    const allowedStatus = status === "Taken" ? "Taken" : "Pending";

    const medicine = await Medicine.create({
      medicineName: medicineName.trim(),
      dosage: dosage.trim(),
      date: date.trim(),
      time: time.trim(),
      notes: notes ? notes.trim() : "",
      status: allowedStatus,
      user: req.userId,
    });

    res.status(201).json({
      message: "Medicine added successfully.",
      medicine,
    });
  } catch (error) {
    console.error("Add medicine error:", error.message);
    res.status(500).json({ message: "Server error while adding medicine." });
  }
});

// GET /api/medicines - View all medicines belonging to the logged-in user
router.get("/", async (req, res) => {
  try {
    const filter = { user: req.userId };

    if (req.query.date) {
      filter.date = req.query.date;
    }

    const medicines = await Medicine.find(filter).sort({ date: 1, time: 1 });
    res.status(200).json(medicines);
  } catch (error) {
    console.error("Get medicines error:", error.message);
    res.status(500).json({ message: "Server error while fetching medicines." });
  }
});

// GET /api/medicines/:id - View a single medicine belonging to the logged-in user
router.get("/:id", async (req, res) => {
  try {
    const medicine = await findOwnedMedicine(req.params.id, req.userId, res);
    if (!medicine) return;

    res.status(200).json(medicine);
  } catch (error) {
    console.error("Get single medicine error:", error.message);
    res.status(500).json({ message: "Server error while fetching medicine." });
  }
});

// PUT /api/medicines/:id - Edit a medicine belonging to the logged-in user
router.put("/:id", async (req, res) => {
  try {
    const medicine = await findOwnedMedicine(req.params.id, req.userId, res);
    if (!medicine) return;

    const { medicineName, dosage, date, time, notes, status } = req.body;

    if (!medicineName || !dosage || !date || !time) {
      return res.status(400).json({
        message: "Medicine name, dosage, date, and time are required.",
      });
    }

    if (status && !["Pending", "Taken"].includes(status)) {
      return res.status(400).json({
        message: "Status must be either Pending or Taken.",
      });
    }

    medicine.medicineName = medicineName.trim();
    medicine.dosage = dosage.trim();
    medicine.date = date.trim();
    medicine.time = time.trim();
    medicine.notes = notes !== undefined ? notes.trim() : medicine.notes;
    if (status) medicine.status = status;

    const updatedMedicine = await medicine.save();

    res.status(200).json({
      message: "Medicine updated successfully.",
      medicine: updatedMedicine,
    });
  } catch (error) {
    console.error("Update medicine error:", error.message);
    res.status(500).json({ message: "Server error while updating medicine." });
  }
});

// PATCH /api/medicines/:id/taken - Mark medicine as Taken
router.patch("/:id/taken", async (req, res) => {
  try {
    const medicine = await findOwnedMedicine(req.params.id, req.userId, res);
    if (!medicine) return;

    medicine.status = "Taken";
    const updatedMedicine = await medicine.save();

    res.status(200).json({
      message: "Medicine marked as Taken.",
      medicine: updatedMedicine,
    });
  } catch (error) {
    console.error("Mark taken error:", error.message);
    res.status(500).json({ message: "Server error while updating status." });
  }
});

// DELETE /api/medicines/:id - Delete a medicine belonging to the logged-in user
router.delete("/:id", async (req, res) => {
  try {
    const medicine = await findOwnedMedicine(req.params.id, req.userId, res);
    if (!medicine) return;

    await medicine.deleteOne();

    res.status(200).json({ message: "Medicine deleted successfully." });
  } catch (error) {
    console.error("Delete medicine error:", error.message);
    res.status(500).json({ message: "Server error while deleting medicine." });
  }
});

module.exports = router;
