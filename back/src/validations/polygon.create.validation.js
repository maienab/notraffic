const isValidName = (name) => {
  return typeof name === "string" && name.trim() !== "";
};

const isValidPointsArray = (points) => {
  return (
    Array.isArray(points) &&
    points.length > 0 &&
    points.every(
      (pt) =>
        Array.isArray(pt) &&
        pt.length === 2 &&
        typeof pt[0] === "number" &&
        typeof pt[1] === "number"
    )
  );
};

export const validatePostReq = (body) => {
  if (
    !body ||
    typeof body !== "object" ||
    !("name" in body) ||
    !("points" in body)
  ) {
    return false;
  }

  return isValidName(body.name) && isValidPointsArray(body.points);
};
