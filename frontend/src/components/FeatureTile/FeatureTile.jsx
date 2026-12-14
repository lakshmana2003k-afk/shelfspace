import PropTypes from "prop-types";
import "./FeatureTile.css";

function FeatureTile({ icon, title, text }) {
  return (
    <li className="feature-tile">
      <img src={icon} alt="" className="feature-tile-icon" />
      <h3>{title}</h3>
      <p>{text}</p>
    </li>
  );
}

FeatureTile.propTypes = {
  icon: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
};

export default FeatureTile;
