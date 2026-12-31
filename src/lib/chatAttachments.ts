import type { DevChatAttachment } from "@/data/types";

const MAX_FILE_BYTES = 2 * 1024 * 1024; // 2 MB raw file cap (safe for KV & fast sync)
const MAX_IMAGE_DIM = 1280;

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 1024) return `${Math.max(0, Math.round(bytes))} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function readAsDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("read failed"));
    reader.readAsDataURL(blob);
  });
}

function compressImageFile(file: File): Promise<DevChatAttachment> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      try {
        let w = img.naturalWidth || img.width;
        let h = img.naturalHeight || img.height;
        if (w > MAX_IMAGE_DIM || h > MAX_IMAGE_DIM) {
          const scale = MAX_IMAGE_DIM / Math.max(w, h);
          w = Math.max(1, Math.round(w * scale));
          h = Math.max(1, Math.round(h * scale));
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error("canvas unavailable"));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        let dataUrl = canvas.toDataURL("image/webp", 0.84);
        if (!dataUrl.startsWith("data:image/webp")) {
          dataUrl = canvas.toDataURL("image/jpeg", 0.84);
        }
        URL.revokeObjectURL(url);
        resolve({
          kind: "image",
          name: file.name || "image.webp",
          mimeType: dataUrl.startsWith("data:image/webp") ? "image/webp" : "image/jpeg",
          size: Math.round(dataUrl.length * 0.75),
          dataUrl,
        });
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("invalid image"));
    };
    img.src = url;
  });
}

export async function prepareChatAttachment(file: File): Promise<DevChatAttachment> {
  if (file.type.startsWith("image/") && file.type !== "image/gif") {
    try {
      const compressed = await compressImageFile(file);
      if (compressed.dataUrl.length <= 2_800_000) return compressed;
    } catch {
      // fall through to raw check
    }
  }

  if (file.size > MAX_FILE_BYTES) {
    throw new Error("ขนาดไฟล์ต้องไม่เกิน 2 MB ครับ");
  }

  const dataUrl = await readAsDataUrl(file);
  if (dataUrl.length > 2_850_000) {
    throw new Error("ขนาดไฟล์หลังเข้ารหัสใหญ่เกิน 2 MB ครับ");
  }

  return {
    kind: file.type.startsWith("image/") ? "image" : "file",
    name: file.name || "file",
    mimeType: file.type || "application/octet-stream",
    size: file.size,
    dataUrl,
  };
}
