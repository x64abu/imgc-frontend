import type { ImageOptions, OutputFormat } from "../redux/image-reducer";

export interface CompressionResult {
    blob: Blob;
    width: number;
    height: number;
    quality: number;
    targetMet: boolean | null;
    resizedForTarget: boolean;
}

interface EncodedImage {
    blob: Blob;
    quality: number;
    width: number;
    height: number;
}

const MIN_QUALITY = 1;
const MAX_QUALITY = 95;
const QUALITY_SEARCH_STEPS = 9;
const RESIZE_SEARCH_STEPS = 12;

function getTargetBytes(size: number, unit: ImageOptions["targetUnit"]): number {
    return size * (unit === "MB" ? 1024 * 1024 : 1024);
}

function getDimensions(
    imageWidth: number,
    imageHeight: number,
    options: ImageOptions
): { width: number; height: number } {
    if (options.resizeMode === "percentage") {
        const scale = Math.max(1, options.resizePercent) / 100;
        return {
            width: Math.max(1, Math.round(imageWidth * scale)),
            height: Math.max(1, Math.round(imageHeight * scale)),
        };
    }

    if (options.resizeMode === "dimensions") {
        return {
            width: Math.min(16384, Math.max(1, Math.round(options.resizeWidth || imageWidth))),
            height: Math.min(16384, Math.max(1, Math.round(options.resizeHeight || imageHeight))),
        };
    }

    return { width: imageWidth, height: imageHeight };
}

function canvasToBlob(canvas: HTMLCanvasElement, format: OutputFormat, quality: number): Promise<Blob> {
    return new Promise((resolve, reject) => {
        const qualityArgument = format === "image/png" ? undefined : quality / 100;
        canvas.toBlob(
            (blob) => {
                if (!blob) {
                    reject(new Error("Your browser could not encode this image format."));
                    return;
                }
                if (blob.type !== format) {
                    reject(new Error(`${format.replace("image/", "").toUpperCase()} export is not supported by this browser.`));
                    return;
                }
                resolve(blob);
            },
            format,
            qualityArgument
        );
    });
}

async function encode(
    canvas: HTMLCanvasElement,
    format: OutputFormat,
    quality: number
): Promise<Blob> {
    return canvasToBlob(canvas, format, quality);
}

async function findBestQuality(
    canvas: HTMLCanvasElement,
    format: OutputFormat,
    targetBytes: number
): Promise<EncodedImage> {
    const minBlob = await encode(canvas, format, MIN_QUALITY);
    const minResult: EncodedImage = {
        blob: minBlob,
        quality: MIN_QUALITY,
        width: canvas.width,
        height: canvas.height,
    };

    if (minBlob.size > targetBytes || format === "image/png") return minResult;

    const maxBlob = await encode(canvas, format, MAX_QUALITY);
    if (maxBlob.size <= targetBytes) {
        return { ...minResult, blob: maxBlob, quality: MAX_QUALITY };
    }

    let low = MIN_QUALITY;
    let high = MAX_QUALITY;
    let best = minResult;

    for (let i = 0; i < QUALITY_SEARCH_STEPS && high - low > 0.5; i += 1) {
        const quality = (low + high) / 2;
        const blob = await encode(canvas, format, quality);
        if (blob.size <= targetBytes) {
            low = quality;
            best = { ...minResult, blob, quality };
        } else {
            high = quality;
        }
    }

    return best;
}

export default async function compressImage(
    imageURL: string,
    imageWidth: number,
    imageHeight: number,
    options: ImageOptions
): Promise<CompressionResult> {
    const response = await fetch(imageURL);
    if (!response.ok) {
        throw new Error("Unable to read the selected image.");
    }

    const bitmap = await createImageBitmap(await response.blob());
    try {
        const dimensions = getDimensions(imageWidth || bitmap.width, imageHeight || bitmap.height, options);
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        if (!context) {
            throw new Error("Unable to create an image canvas.");
        }

        canvas.width = dimensions.width;
        canvas.height = dimensions.height;
        if (options.outputFormat === "image/jpeg") {
            context.fillStyle = "#ffffff";
            context.fillRect(0, 0, dimensions.width, dimensions.height);
        }
        context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

        if (!options.targetEnabled) {
            const blob = await encode(canvas, options.outputFormat, options.qualityValue);
            return {
                blob,
                width: canvas.width,
                height: canvas.height,
                quality: options.qualityValue,
                targetMet: null,
                resizedForTarget: false,
            };
        }

        const targetBytes = getTargetBytes(options.targetSize, options.targetUnit);
        if (!Number.isFinite(targetBytes) || targetBytes < 1) {
            throw new Error("Enter a target file size greater than zero.");
        }

        let best = await findBestQuality(canvas, options.outputFormat, targetBytes);
        if (best.blob.size <= targetBytes || !options.resizeToTarget) {
            return {
                ...best,
                targetMet: best.blob.size <= targetBytes,
                resizedForTarget: false,
            };
        }

        const initialWidth = canvas.width;
        const initialHeight = canvas.height;
        for (let attempt = 0; attempt < RESIZE_SEARCH_STEPS; attempt += 1) {
            const scale = Math.min(0.85, Math.sqrt(targetBytes / best.blob.size) * 0.9);
            const nextWidth = Math.max(1, Math.floor(canvas.width * scale));
            const nextHeight = Math.max(1, Math.floor(canvas.height * scale));
            if (nextWidth === canvas.width && nextHeight === canvas.height) break;

            canvas.width = nextWidth;
            canvas.height = nextHeight;
            context.clearRect(0, 0, nextWidth, nextHeight);
            if (options.outputFormat === "image/jpeg") {
                context.fillStyle = "#ffffff";
                context.fillRect(0, 0, nextWidth, nextHeight);
            }
            context.drawImage(bitmap, 0, 0, nextWidth, nextHeight);
            best = await findBestQuality(canvas, options.outputFormat, targetBytes);
            if (best.blob.size <= targetBytes) {
                return { ...best, targetMet: true, resizedForTarget: true };
            }
            if (nextWidth === 1 && nextHeight === 1) break;
        }

        return {
            ...best,
            targetMet: false,
            resizedForTarget: best.width !== initialWidth || best.height !== initialHeight,
        };
    } finally {
        bitmap.close();
    }
}
