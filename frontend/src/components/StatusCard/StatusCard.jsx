import PropTypes from "prop-types";
import "./StatusCard.css";

function StatusCard({ label, count, selected, onSelect }) {
  return (
    <button
      type="button"
      className={`status-card${selected ? " selected" : ""}`}
      aria-pressed={selected}
      onClick={onSelect}
    >
      <span className="status-card-count">{count}</span>
      <span className="status-card-label">{label}</span>
    </button>
  );
}

StatusCard.propTypes = {
  label: PropTypes.string.isRequired,
  count: PropTypes.oneOfType([PropTypes.number, PropTypes.string]).isRequired,
  selected: PropTypes.bool.isRequired,
  onSelect: PropTypes.func.isRequired,
};

export default StatusCard;
