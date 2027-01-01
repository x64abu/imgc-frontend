export default async function compressImage(imageURL: string, qualityValue: number): Promise<Blob> {
  const response = await fetch(imageURL);
  if (!response.ok) {
    throw new Error("Unable to read the selected image.");
  }

  const bitmap = await createImageBitmap(await response.blob());
  try {
    const canvas = document.createElement("canvas");
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;

    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Unable to create an image canvas.");
    }

    context.drawImage(bitmap, 0, 0);

    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error("Unable to compress the selected image."));
        },
        "image/jpeg",
        Math.min(0.95, Math.max(0.01, qualityValue / 100))
      );
    });
  } finally {
    bitmap.close();
  }
}
