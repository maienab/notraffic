import "./PolygonControls.css";

const PolygonControls = ({
  isPolygonComplete,
  points,
  onComplete,
  onReset,
  onSave,
}) => {
  return (
    <div className="polygon-controls">
      <button
        className="polygon-button"
        onClick={onSave}
        disabled={!isPolygonComplete}
      >
        Save to DB
      </button>
      <button
        className="polygon-button"
        onClick={onComplete}
        disabled={isPolygonComplete || points.length < 3}
      >
        Complete Polygon
      </button>
      <button className="polygon-button" onClick={onReset}>
        Reset
      </button>
    </div>
  );
};

export default PolygonControls;
