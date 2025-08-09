export const validateDeleteReq = (params) => {
  if (
    !params ||
    typeof params !== "object" ||
    Object.keys(params).length !== 1 ||
    !("id" in params)
  ) {
    return false;
  }
  const id = params.id;
  return typeof id === "string" && id.trim() !== "" && !isNaN(Number(id));
};
