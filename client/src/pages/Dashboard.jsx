import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import MedicineCard from "../components/MedicineCard";
import Modal from "../components/Modal";
import { DashboardBannerArt } from "../components/Artwork";
import { apiRequest } from "../utils/api";
import {
  getReminderStatus,
  getTodayDateString,
  sortByDateAndTime,
} from "../utils/reminderStatus";

export default function Dashboard() {
  const [medicines, setMedicines] = useState([]);
  const [now, setNow] = useState(() => new Date());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [showTakenModal, setShowTakenModal] = useState(false);

  const fetchTodayMedicines = async () => {
    try {
      setError("");
      const today = getTodayDateString(new Date());
      const data = await apiRequest(`/medicines?date=${today}`);
      setMedicines(sortByDateAndTime(data));
      setNow(new Date());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodayMedicines();

    // Refresh reminder statuses every minute
    const intervalId = setInterval(() => {
      setNow(new Date());
    }, 60000);

    return () => clearInterval(intervalId);
  }, []);

  const handleMarkTaken = async (id) => {
    setUpdatingId(id);
    setError("");
    try {
      const data = await apiRequest(`/medicines/${id}/taken`, {
        method: "PATCH",
      });
      setMedicines((prev) =>
        prev.map((item) => (item._id === id ? data.medicine : item))
      );
      setShowTakenModal(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const medicinesWithStatus = medicines.map((medicine) => ({
    medicine,
    reminderStatus: getReminderStatus(medicine, now),
  }));

  const dueCount = medicinesWithStatus.filter(
    (item) => item.reminderStatus === "Due Now"
  ).length;
  const upcomingCount = medicinesWithStatus.filter(
    (item) => item.reminderStatus === "Upcoming"
  ).length;
  const missedCount = medicinesWithStatus.filter(
    (item) => item.reminderStatus === "Missed"
  ).length;
  const takenCount = medicinesWithStatus.filter(
    (item) => item.reminderStatus === "Taken"
  ).length;

  const totalCount = medicinesWithStatus.length;
  const progressPct = totalCount > 0 ? Math.round((takenCount / totalCount) * 100) : 0;

  const formattedDate = now.toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <Layout>
      <section className="dashboard-banner">
        <div className="banner-content">
          <div className="banner-eyebrow">
            <span className="pulse-dot" aria-hidden="true" />
            <span>{formattedDate}</span>
          </div>
          <h1>Dashboard</h1>
          <p className="banner-subtitle">Your Health, Our Priority!</p>
          <p className="banner-note">Never miss your medicine again — stay on schedule effortlessly.</p>
          <div className="banner-actions">
            <Link to="/add-medicine" className="btn btn-primary btn-sm">
              + Add Medicine
            </Link>
            <Link to="/medicines" className="btn btn-outline btn-sm">
              View Schedule
            </Link>
          </div>
        </div>
        <DashboardBannerArt />
      </section>

      <section className="summary-grid">
        <div className="summary-card summary-due">
          <div className="summary-icon icon-due" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div>
            <p className="summary-label">Due Now</p>
            <h2 className="summary-count">{dueCount}</h2>
            <p className="summary-unit">{dueCount === 1 ? "Medicine" : "Medicines"}</p>
          </div>
        </div>

        <div className="summary-card summary-upcoming">
          <div className="summary-icon icon-upcoming" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 7 12 12 15.5 14" />
            </svg>
          </div>
          <div>
            <p className="summary-label">Upcoming</p>
            <h2 className="summary-count">{upcomingCount}</h2>
            <p className="summary-unit">{upcomingCount === 1 ? "Medicine" : "Medicines"}</p>
          </div>
        </div>

        <div className="summary-card summary-missed">
          <div className="summary-icon icon-missed" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
              <line x1="12" y1="7" x2="12" y2="13" />
              <circle cx="12" cy="17" r="1" fill="currentColor" />
            </svg>
          </div>
          <div>
            <p className="summary-label">Missed</p>
            <h2 className="summary-count">{missedCount}</h2>
            <p className="summary-unit">{missedCount === 1 ? "Medicine" : "Medicines"}</p>
          </div>
        </div>
      </section>

      <section className="panel-card">
        <div className="panel-header">
          <div>
            <h2>Today&apos;s Medicines</h2>
            {totalCount > 0 && (
              <p className="section-subtitle">
                {takenCount} of {totalCount} completed today ({progressPct}%)
              </p>
            )}
          </div>
          <Link to="/medicines" className="view-all-link">
            View All →
          </Link>
        </div>

        {totalCount > 0 && (
          <div className="progress-track" aria-label={`${progressPct}% medicines taken today`}>
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        )}

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <p className="empty-state">Loading today&apos;s medicines...</p>
        ) : medicinesWithStatus.length === 0 ? (
          <div className="empty-state">
            <p>No medicines scheduled for today.</p>
            <Link to="/add-medicine" className="btn btn-primary btn-sm">
              + Add Medicine
            </Link>
          </div>
        ) : (
          <div className="medicine-list">
            {medicinesWithStatus.map(({ medicine, reminderStatus }, idx) => (
              <MedicineCard
                key={medicine._id}
                medicine={medicine}
                reminderStatus={reminderStatus}
                index={idx}
                onMarkTaken={handleMarkTaken}
                isUpdating={updatingId === medicine._id}
              />
            ))}
          </div>
        )}
      </section>

      <Modal
        isOpen={showTakenModal}
        title="Medicine Marked as Taken!"
        message="Great! Keep taking care of your health."
        confirmText="OK"
        onConfirm={() => setShowTakenModal(false)}
        icon={
          <div className="success-icon-badge">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        }
      />
    </Layout>
  );
}
