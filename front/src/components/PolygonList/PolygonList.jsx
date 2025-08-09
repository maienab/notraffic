import { deletePolygon } from "../../services/polygonService";
import "./PolygonList.css";
import { sleep } from "../../utils/delay";
import { loadPolygons } from "../../utils/polygonUtils";

const formatPoints = (points) =>
  points.map(([x, y]) => `(${x}, ${y})`).join(", ");

const PolygonList = ({ allPoints, setAllPoints, setError, loadingBarRef }) => {
  const handleDelete = async (id) => {
    if (!id) return;
    const confirmed = window.confirm(
      "Are you sure you want to delete this polygon?"
    );
    if (!confirmed) return;
    try {
      loadingBarRef.current.continuousStart();
      await sleep();
      const success = await deletePolygon(id);
      if (success) {
        alert(`Polygon ${id} deleted successfully.`);
        loadPolygons(setAllPoints, setError, loadingBarRef);
      } else {
        alert("Failed to delete polygon.");
      }
    } catch (error) {
      console.error("Error during deletion:", error);
      alert(`Delete failed: ${error.message || "Unknown error"}`);
    } finally {
      loadingBarRef.current.complete();
    }
  };

  return (
    <div className="polygon-list">
      <h2>Polygon List</h2>

      {allPoints.length === 0 ? (
        <p>No polygons available.</p>
      ) : (
        <table className="polygon-table">
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col">Name</th>
              <th scope="col">Points</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {allPoints.map(({ id, name, points }) => (
              <tr key={id}>
                <td>{id}</td>
                <td>{name}</td>
                <td>{formatPoints(points)}</td>
                <td>
                  <button onClick={() => handleDelete(id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default PolygonList;
