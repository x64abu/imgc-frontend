import { useSelector } from "react-redux";
import type { ImageState } from "../redux/image-reducer";
import BeforeAfterComparisonC from "./BeforeAfterComparison";
import ImageInfoC from "./ImageInfo";
import OutputButtonsC from "./OutputButtons";

const OutputC = () => {
    const { outputFormat, achievedQuality, targetEnabled, targetMet, resizedForTarget } =
        useSelector((state: { image: ImageState }) => state.image);
    const formatName = outputFormat.replace("image/", "").toUpperCase();

    return (
        <section className="flex w-full flex-col items-center">
            <h2 className="mb-4 text-lg font-medium">Image ready</h2>
            <BeforeAfterComparisonC />
            <ImageInfoC />
            <p className="mb-3 text-xs text-gray-500 dark:text-[#b3b3b3]">
                {formatName}{outputFormat !== "image/png" ? ` · ${achievedQuality.toFixed(1)}% quality` : " · lossless"}
            </p>
            {targetEnabled && targetMet === false && (
                <p className="mb-3 text-center text-sm text-amber-700 dark:text-amber-400" role="status">
                    The requested target could not be reached. The smallest available output is shown.
                </p>
            )}
            {targetEnabled && targetMet && resizedForTarget && (
                <p className="mb-3 text-center text-sm text-gray-600 dark:text-[#b3b3b3]" role="status">
                    Dimensions were reduced to meet your target size.
                </p>
            )}
            <OutputButtonsC />
        </section>
    );
};

export default OutputC;
