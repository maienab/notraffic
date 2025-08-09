export const loadImage = (url) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = url;

    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Image failed to load"));
  });
