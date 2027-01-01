import { useSelector } from "react-redux";
import prettyBytes from "pretty-bytes";
import type { ImageState } from "../redux/image-reducer";

const ImageInfoC = () => {
    const {
        imageURL,
        imageName,
        imageSize,
        imageWidth,
        imageHeight,
        currentStage,
        outputSize,
        outputWidth,
        outputHeight,
    } = useSelector((state: { image: ImageState }) => state.image);
    const reduction = imageSize > 0 ? ((imageSize - outputSize) / imageSize) * 100 : 0;

    return (
        <div className="mb-5 flex w-full flex-col items-center gap-2 text-center">
            {currentStage !== "Output" && imageURL && (
                <img src={imageURL} alt="" className="h-20 max-w-full rounded object-contain" />
            )}
            <p className="max-w-full break-all text-xs text-gray-600 dark:text-[#b3b3b3]">
                {imageName} · {imageWidth} × {imageHeight}
            </p>
            {currentStage === "Output" ? (
                <div className="flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-xs text-gray-600 dark:text-[#b3b3b3]">
                    <p>Original: {prettyBytes(imageSize)} · {imageWidth} × {imageHeight}</p>
                    <p>Processed: {prettyBytes(outputSize)} · {outputWidth} × {outputHeight}</p>
                    <p className={reduction >= 0 ? "text-green-700 dark:text-green-400" : "text-amber-700 dark:text-amber-400"}>
                        {reduction >= 0 ? `${reduction.toFixed(1)}% smaller` : `${Math.abs(reduction).toFixed(1)}% larger`}
                    </p>
                </div>
            ) : (
                <p className="text-xs text-gray-500 dark:text-[#b3b3b3]">Original size: {prettyBytes(imageSize)}</p>
            )}
        </div>
    );
};

export default ImageInfoC;
