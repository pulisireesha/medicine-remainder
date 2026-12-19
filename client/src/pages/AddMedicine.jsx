import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { AddMedicineIllustration } from "../components/Artwork";
import { apiRequest } from "../utils/api";
import { getTodayDateString } from "../utils/reminderStatus";

export default function AddMedicine() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    medicineName: "",
    dosage: "",
    date: getTodayDateString(),
    time: "",
    notes: "",
    status: "Pending",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.medicineName.trim() || !form.dosage.trim() || !form.date || !form.time) {
      setError("Please fill in Medicine Name, Dosage, Date, and Time.");
      return;
    }

    setLoading(true);
    try {
      await apiRequest("/medicines", {
        method: "POST",
        body: JSON.stringify({
          medicineName: form.medicineName.trim(),
          dosage: form.dosage.trim(),
          date: form.date,
          time: form.time,
          notes: form.notes.trim(),
          status: form.status,
        }),
      });
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="split-panel-card">
        <div className="form-section">
          <div className="page-heading">
            <span className="heading-circle-icon" aria-hidden="true">+</span>
            <div>
              <h1>Add Medicine</h1>
              <p>Add a new medicine to your list</p>
            </div>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="medicine-form" noValidate>
            <div className="form-grid">
              <div className="form-field">
                <label htmlFor="medicineName">Medicine Name *</label>
                <input
                  id="medicineName"
                  name="medicineName"
                  type="text"
                  placeholder="e.g. Paracetamol"
                  value={form.medicineName}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="dosage">Dosage *</label>
                <input
                  id="dosage"
                  name="dosage"
                  type="text"
                  placeholder="e.g. 500 mg"
                  value={form.dosage}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="date">Date *</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="time">Time *</label>
                <input
                  id="time"
                  name="time"
                  type="time"
                  value={form.time}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="notes">Notes (Optional)</label>
                <input
                  id="notes"
                  name="notes"
                  type="text"
                  placeholder="e.g. after food"
                  value={form.notes}
                  onChange={handleChange}
                />
              </div>

              <div className="form-field">
                <label htmlFor="status">Status</label>
                <select
                  id="status"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="Taken">Taken</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? "Adding..." : "Add Medicine"}
            </button>
          </form>
        </div>

        <aside className="form-side-illustration">
          <AddMedicineIllustration />
          <p className="side-quote">
            A small reminder
            <br />
            for a healthier you! <span aria-hidden="true">❤️</span>
          </p>
        </aside>
      </div>
    </Layout>
  );
}
