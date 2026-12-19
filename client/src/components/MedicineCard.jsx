import React from "react";
import { PillIcon } from "./Artwork";
import StatusBadge from "./StatusBadge";
import { formatTime12h } from "../utils/reminderStatus";

export default function MedicineCard({ medicine, reminderStatus, index, onMarkTaken, isUpdating }) {
  const isTaken = reminderStatus === "Taken";
  const statusSlug = reminderStatus.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className={`medicine-row-card accent-${statusSlug}`}>
      <div className="medicine-row-left">
        <div className="pill-avatar">
          <PillIcon variant={index} />
        </div>
        <div className="medicine-info">
          <h4>{medicine.medicineName}</h4>
          <p>
            <span className="dosage-inline">{medicine.dosage}</span>
            {medicine.notes ? ` • ${medicine.notes}` : ""}
          </p>
        </div>
      </div>

      <div className="medicine-row-right">
        <span className="medicine-time-pill">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <polyline points="12 7 12 12 15.5 14" />
          </svg>
          {formatTime12h(medicine.time)}
        </span>
        <StatusBadge status={reminderStatus} />
        {isTaken ? (
          <button type="button" className="btn btn-taken" disabled>
            Taken ✓
          </button>
        ) : (
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onMarkTaken(medicine._id)}
            disabled={isUpdating}
          >
            {isUpdating ? "Saving..." : "Mark as Taken"}
          </button>
        )}
      </div>
    </div>
  );
}
