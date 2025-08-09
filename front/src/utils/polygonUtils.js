import { fetchPolygons } from "../services/polygonService";
import { sleep } from "./delay";

export const loadPolygons = async (setAllPoints, setError, loadingBarRef) => {
  try {
    loadingBarRef.current.continuousStart();
    await sleep();
    const data = await fetchPolygons();
    if (data) {
      setAllPoints(data);
    } else {
      setError("No polygons found.");
    }
  } catch (err) {
    setError("Failed to fetch polygons.");
  } finally {
    loadingBarRef.current.complete();
  }
};
