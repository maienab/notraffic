import { useState, useEffect, useRef, useCallback } from "react";
import LoadingBar from "react-top-loading-bar";
import PolygonCanvasDisplay from "../PolygonCanvasDisplay/PolygonCanvasDisplay";
import PolygonControls from "../PolygonControls/PolygonControls";
import { postPolygon } from "../../services/polygonService";
import PolygonList from "../PolygonList/PolygonList";
import { loadImage } from "../../utils/imageUtils";
import { loadPolygons } from "../../utils/polygonUtils";
import { sleep } from "../../utils/delay";

import "./PolygonCanvas.css";

const IMAGE_URL = "https://picsum.photos/1920/1080";

const PolygonCanvas = () => {
  const loadingBarRef = useRef(null);
  const imageRef = useRef(null);
  const [points, setPoints] = useState([]);
  const [isPolygonComplete, setIsPolygonComplete] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [allPoints, setAllPoints] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadPolygons(setAllPoints, setError, loadingBarRef);
  }, []);

  useEffect(() => {
    let alive = true;
    loadingBarRef.current?.continuousStart();
    loadImage(IMAGE_URL)
      .then((img) => {
        if (!alive) return;
        imageRef.current = img;
        setIsImageLoaded(true);
      })
      .catch(() => alive && setIsImageLoaded(false))
      .finally(() => loadingBarRef.current?.complete());
    return () => {
      alive = false;
    };
  }, []);

  const handleCanvasClick = useCallback(
    (e) => {
      if (!isImageLoaded || isPolygonComplete) return;

      const canvas = e.target;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      setPoints((prev) => [...prev, { x, y }]);
    },
    [isImageLoaded, isPolygonComplete]
  );

  const handleComplete = () => {
    if (points.length >= 3) {
      setIsPolygonComplete(true);
    } else {
      alert("A polygon requires at least 3 points.");
    }
  };

  const handleReset = () => {
    setPoints([]);
    setIsPolygonComplete(false);
  };

  const handleSaveToDB = async () => {
    try {
      if (!isPolygonComplete || points.length < 3) {
        alert("Complete the polygon before saving.");
        return;
      }
      loadingBarRef.current.continuousStart();
      await sleep();
      const maxId =
        allPoints && allPoints.length > 0
          ? Math.max(...allPoints.map((p) => p.id))
          : 0;
      const response = await postPolygon(points, maxId + 1);
      console.log("Saved successfully:", response);
      alert("Polygon saved successfully.");
      handleReset();
      loadPolygons(setAllPoints, setError, loadingBarRef);
    } catch (error) {
      console.error("Failed to save polygon:", error);
      alert(`Save failed: ${error.message || "Unknown error"}`);
    } finally {
      loadingBarRef.current.complete();
    }
  };

  return (
    <div className="polygon-canvas-container ">
      <LoadingBar color="#f11946" ref={loadingBarRef} height={8} />
      {error && !allPoints?.length && (
        <div className="error-container ">{error}</div>
      )}
      <PolygonCanvasDisplay
        points={points}
        isPolygonComplete={isPolygonComplete}
        onCanvasClick={handleCanvasClick}
        imageLoaded={isImageLoaded}
        image={imageRef.current}
        allPoints={allPoints}
      />
      <PolygonControls
        isPolygonComplete={isPolygonComplete}
        points={points}
        onComplete={handleComplete}
        onReset={handleReset}
        onSave={handleSaveToDB}
      />
      <PolygonList
        allPoints={allPoints}
        setAllPoints={setAllPoints}
        setError={setError}
        loadingBarRef={loadingBarRef}
      />
    </div>
  );
};

export default PolygonCanvas;
