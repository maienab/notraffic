export const CANVAS_WIDTH = 800;
export const CANVAS_HEIGHT = 450;

export const drawObjects = (canvasRef, points, image, allPolygons = []) => {
  const ctx = canvasRef.current.getContext("2d");

  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.drawImage(image, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  allPolygons.forEach((polygon) => {
    drawPolygon(ctx, polygon.points, polygon.id, polygon.name);
  });

  if (points.length > 0) {
    drawPoints(ctx, points);
  }
};

const drawPolygon = (ctx, points, id, name) => {
  if (!points || points.length < 3) return;

  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i][0], points[i][1]);
  }
  ctx.closePath();

  ctx.fillStyle = "rgba(255, 0, 0, 0.2)";
  ctx.fill();

  ctx.strokeStyle = "red";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "black";
  ctx.font = "16px Arial";
  ctx.fillText(`${name} (ID: ${id})`, points[0][0] + 5, points[0][1] - 5);
};

const drawPoints = (ctx, points) => {
  points.forEach(({ x, y }) => {
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, 2 * Math.PI);
    ctx.fillStyle = "blue";
    ctx.fill();
  });
};
