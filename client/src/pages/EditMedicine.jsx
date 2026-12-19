import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { EditMedicineIllustration } from "../components/Artwork";
import { apiRequest } from "../utils/api";

export default function EditMedicine() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    medicineName: "",
    dosage: "",
    date: "",
    time: "",
    notes: "",
    status: "Pending",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMedicine = async () => {
      try {
        const data = await apiRequest(`/medicines/${id}`);
        setForm({
          medicineName: data.medicineName || "",
          dosage: data.dosage || "",
          date: data.date || "",
          time: data.time || "",
          notes: data.notes || "",
          status: data.status || "Pending",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMedicine();
  }, [id]);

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

    setSaving(true);
    try {
      await apiRequest(`/medicines/${id}`, {
        method: "PUT",
        body: JSON.stringify({
          medicineName: form.medicineName.trim(),
          dosage: form.dosage.trim(),
          date: form.date,
          time: form.time,
          notes: form.notes.trim(),
          status: form.status,
        }),
      });
      navigate("/medicines");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Layout>
      <div className="split-panel-card">
        <div className="form-section">
          <div className="page-heading">
            <span className="heading-edit-icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            </span>
            <div>
              <h1>Edit Medicine</h1>
              <p>Update your medicine details</p>
            </div>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          {loading ? (
            <p className="empty-state">Loading medicine details...</p>
          ) : (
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
                    placeholder="e.g. after breakfast"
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

              <div className="form-button-row">
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? "Updating..." : "Update Medicine"}
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => navigate("/medicines")}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        <aside className="form-side-illustration">
          <EditMedicineIllustration />
          <p className="side-quote">
            Take Care
            <br />
            Always! <span aria-hidden="true">❤️</span>
          </p>
        </aside>
      </div>
    </Layout>
  );
}
