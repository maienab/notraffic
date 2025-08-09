import { useRef, useEffect } from "react";
import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  drawObjects,
} from "../../utils/canvasUtils";
import "./PolygonCanvasDisplay.css";

const PolygonCanvasDisplay = ({
  points = [],
  onCanvasClick,
  imageLoaded,
  image,
  allPoints = [],
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!imageLoaded || !canvasRef.current || !image?.complete) return;
    drawObjects(canvasRef, points, image, allPoints);
  }, [points, imageLoaded, image, allPoints]);

  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_WIDTH}
      height={CANVAS_HEIGHT}
      onClick={onCanvasClick}
      className="canvas-container"
      role="img"
      aria-label="Polygon canvas"
    />
  );
};

export default PolygonCanvasDisplay;
