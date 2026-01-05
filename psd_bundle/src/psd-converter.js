import { readPsd } from 'ag-psd';

function pickCanvasFromPsd(psd) {
  if (!psd) {
    throw new Error('Document PSD vide ou invalide');
  }

  // 1) Canvas composite (document complet)
  if (psd.canvas) {
    return psd.canvas;
  }

  // 2) Sinon, on cherche le premier calque avec un canvas
  if (Array.isArray(psd.children)) {
    for (const child of psd.children) {
      if (child && child.canvas) {
        return child.canvas;
      }
    }
  }

  throw new Error("Impossible de trouver une image exploitable dans ce PSD.");
}

function canvasToPngDataUrl(canvas) {
  if (!canvas || typeof canvas.toDataURL !== 'function') {
    throw new Error('Canvas invalide pour la conversion PNG');
  }
  return canvas.toDataURL('image/png');
}

export async function convertPsdFileToDataUrl(file) {
  if (!file) {
    throw new Error('Aucun fichier PSD fourni.');
  }

  const buf = await file.arrayBuffer();

  // readPsd sait lire directement un ArrayBuffer côté navigateur
  const psd = readPsd(buf);
  const canvas = pickCanvasFromPsd(psd);
  return canvasToPngDataUrl(canvas);
}

if (typeof window !== 'undefined') {
  window.convertPsdFileToDataUrl = convertPsdFileToDataUrl;
}
