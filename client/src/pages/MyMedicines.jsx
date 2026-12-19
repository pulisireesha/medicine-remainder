import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import StatusBadge from "../components/StatusBadge";
import Modal from "../components/Modal";
import { PillIcon } from "../components/Artwork";
import { apiRequest } from "../utils/api";
import {
  formatTime12h,
  getReminderStatus,
  sortByDateAndTime,
} from "../utils/reminderStatus";

export default function MyMedicines() {
  const navigate = useNavigate();
  const [medicines, setMedicines] = useState([]);
  const [now, setNow] = useState(() => new Date());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchMedicines = async () => {
    try {
      setError("");
      const data = await apiRequest("/medicines");
      setMedicines(sortByDateAndTime(data));
      setNow(new Date());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedicines();
    const intervalId = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(intervalId);
  }, []);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await apiRequest(`/medicines/${deleteTarget._id}`, { method: "DELETE" });
      setMedicines((prev) => prev.filter((item) => item._id !== deleteTarget._id));
      setDeleteTarget(null);
    } catch (err) {
      setError(err.message);
      setDeleteTarget(null);
    }
  };

  return (
    <Layout>
      <section className="panel-card">
        <div className="panel-header">
          <div>
            <h1 className="section-title">
              My Medicines{" "}
              {!loading && <span className="count-pill">{medicines.length}</span>}
            </h1>
            <p className="section-subtitle">Manage your medicines easily</p>
          </div>
          <Link to="/add-medicine" className="btn btn-primary btn-sm">
            + Add Medicine
          </Link>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <p className="empty-state">Loading medicines...</p>
        ) : medicines.length === 0 ? (
          <div className="empty-state">
            <p>You have not added any medicines yet.</p>
            <Link to="/add-medicine" className="btn btn-primary btn-sm">
              + Add Your First Medicine
            </Link>
          </div>
        ) : (
          <div className="table-wrapper">
            <table className="medicine-table">
              <thead>
                <tr>
                  <th>Medicine</th>
                  <th>Dosage</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {medicines.map((medicine, idx) => {
                  const status = getReminderStatus(medicine, now);
                  return (
                    <tr key={medicine._id}>
                      <td>
                        <div className="table-med-cell">
                          <PillIcon variant={idx} />
                          <div>
                            <strong>{medicine.medicineName}</strong>
                            {medicine.notes && (
                              <span className="table-notes">{medicine.notes}</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="dosage-pill">{medicine.dosage}</span>
                      </td>
                      <td>{medicine.date}</td>
                      <td>{formatTime12h(medicine.time)}</td>
                      <td>
                        <StatusBadge status={status} />
                      </td>
                      <td>
                        <div className="action-buttons">
                          <button
                            type="button"
                            className="icon-btn icon-edit"
                            title="Edit medicine"
                            aria-label={`Edit ${medicine.medicineName}`}
                            onClick={() => navigate(`/edit-medicine/${medicine._id}`)}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M12 20h9" />
                              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                            </svg>
                          </button>
                          <button
                            type="button"
                            className="icon-btn icon-delete"
                            title="Delete medicine"
                            aria-label={`Delete ${medicine.medicineName}`}
                            onClick={() => setDeleteTarget(medicine)}
                          >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6l-1 14H6L5 6" />
                              <path d="M10 11v6M14 11v6" />
                              <path d="M9 6V4h6v2" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <Modal
        isOpen={Boolean(deleteTarget)}
        title="Delete this medicine?"
        message={
          deleteTarget
            ? `Are you sure you want to remove ${deleteTarget.medicineName}?`
            : ""
        }
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="danger"
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </Layout>
  );
}
