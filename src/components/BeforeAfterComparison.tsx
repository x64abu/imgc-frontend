import { useState } from "react";
import { useSelector } from "react-redux";
import type { ImageState } from "../redux/image-reducer";

const BeforeAfterComparisonC = () => {
    const { imageURL, outputURL, imageName } = useSelector((state: { image: ImageState }) => state.image);
    const [position, setPosition] = useState(50);

    if (!imageURL || !outputURL) return null;

    return (
        <div className="w-full">
            <div className="relative mx-auto h-56 w-full overflow-hidden rounded-lg bg-[linear-gradient(45deg,#ddd_25%,transparent_25%),linear-gradient(-45deg,#ddd_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#ddd_75%),linear-gradient(-45deg,transparent_75%,#ddd_75%)] bg-[length:20px_20px] bg-[position:0_0,0_10px,10px_-10px,-10px_0] dark:bg-[#282828]">
                <img src={outputURL} alt={`Processed ${imageName}`} className="absolute inset-0 h-full w-full object-contain" />
                <img
                    src={imageURL}
                    alt={`Original ${imageName}`}
                    className="absolute inset-0 h-full w-full object-contain"
                    style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                />
                <div
                    className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow"
                    style={{ left: `${position}%` }}
                    aria-hidden="true"
                >
                    <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-sm text-gray-700 shadow">
                        &lt;-&gt;
                    </span>
                </div>
                <span className="absolute left-2 top-2 rounded bg-black/60 px-2 py-1 text-xs text-white">Original</span>
                <span className="absolute right-2 top-2 rounded bg-black/60 px-2 py-1 text-xs text-white">Processed</span>
            </div>
            <label className="sr-only" htmlFor="comparison-slider">Compare original and processed image</label>
            <input
                id="comparison-slider"
                type="range"
                min="0"
                max="100"
                value={position}
                onChange={(event) => setPosition(Number(event.target.value))}
                className="mt-3 w-full accent-gray-600"
            />
        </div>
    );
};

export default BeforeAfterComparisonC;
