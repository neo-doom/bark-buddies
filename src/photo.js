// Photo helpers. Everything gets downscaled to a modest JPEG data URL before
// it's stored, so the on-device database stays small and the app stays snappy.

const MAX_DIM = 1280;
const QUALITY = 0.82;

// Draw any image-like source (video frame or <img>) to a downscaled JPEG.
export function drawToDataUrl(source, sw, sh, maxDim = MAX_DIM, quality = QUALITY) {
  const scale = Math.min(1, maxDim / Math.max(sw, sh));
  const w = Math.round(sw * scale);
  const h = Math.round(sh * scale);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(source, 0, 0, w, h);
  return canvas.toDataURL('image/jpeg', quality);
}

export function captureVideoFrame(video, maxDim = MAX_DIM, quality = QUALITY) {
  const sw = video.videoWidth;
  const sh = video.videoHeight;
  if (!sw || !sh) return null;
  return drawToDataUrl(video, sw, sh, maxDim, quality);
}

// Read a picked file, downscale it, and return a JPEG data URL.
export function fileToDataUrl(file, maxDim = MAX_DIM, quality = QUALITY) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => resolve(drawToDataUrl(img, img.naturalWidth, img.naturalHeight, maxDim, quality));
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
