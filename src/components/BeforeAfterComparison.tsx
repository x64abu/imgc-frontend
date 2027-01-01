import { useState, type PointerEvent } from "react";
import { useSelector } from "react-redux";
import type { ImageState } from "../redux/image-reducer";

const BeforeAfterComparisonC = () => {
    const { imageURL, outputURL, imageName, imageWidth, imageHeight } =
        useSelector((state: { image: ImageState }) => state.image);
    const [position, setPosition] = useState(50);
    const ratio = imageWidth > 0 && imageHeight > 0 ? imageWidth / imageHeight : 1;
    const frameMaxWidth = Math.min(560, 360 * ratio);

    if (!imageURL || !outputURL) return null;

    const updateFromPointer = (event: PointerEvent<HTMLDivElement>) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        const nextPosition = ((event.clientX - bounds.left) / bounds.width) * 100;
        setPosition(Math.round(Math.max(0, Math.min(100, nextPosition))));
    };

    const startDragging = (event: PointerEvent<HTMLDivElement>) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        updateFromPointer(event);
    };

    return (
        <div className="mx-auto w-full" style={{ maxWidth: `${frameMaxWidth}px` }}>
            <div
                className="relative mx-auto w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-lg bg-[linear-gradient(45deg,#e5e7eb_25%,transparent_25%),linear-gradient(-45deg,#e5e7eb_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#e5e7eb_75%),linear-gradient(-45deg,transparent_75%,#e5e7eb_75%)] bg-[length:16px_16px] bg-[position:0_0,0_8px,8px_-8px,-8px_0] dark:bg-[#282828]"
                style={{ aspectRatio: `${imageWidth || 1} / ${imageHeight || 1}` }}
                onPointerDown={startDragging}
                onPointerMove={(event) => {
                    if (event.currentTarget.hasPointerCapture(event.pointerId)) updateFromPointer(event);
                }}
                onPointerUp={(event) => {
                    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                        updateFromPointer(event);
                        event.currentTarget.releasePointerCapture(event.pointerId);
                    }
                }}
                onPointerCancel={(event) => {
                    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
                        event.currentTarget.releasePointerCapture(event.pointerId);
                    }
                }}
                role="slider"
                aria-label="Before and after image comparison"
                aria-orientation="horizontal"
                tabIndex={0}
                onKeyDown={(event) => {
                    if (event.key === "ArrowLeft") {
                        event.preventDefault();
                        setPosition((current) => Math.max(0, current - 1));
                    } else if (event.key === "ArrowRight") {
                        event.preventDefault();
                        setPosition((current) => Math.min(100, current + 1));
                    } else if (event.key === "Home") {
                        event.preventDefault();
                        setPosition(0);
                    } else if (event.key === "End") {
                        event.preventDefault();
                        setPosition(100);
                    }
                }}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={position}
                aria-valuetext={`${position}% original visible`}
            >
                <img
                    src={outputURL}
                    alt={`Processed ${imageName}`}
                    draggable={false}
                    className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                />
                <img
                    src={imageURL}
                    alt={`Original ${imageName}`}
                    draggable={false}
                    className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                    style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
                />
                <div
                    className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow"
                    style={{ left: `${position}%` }}
                    aria-hidden="true"
                >
                    <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-lg font-medium text-gray-700 shadow">
                        ↔
                    </span>
                </div>
                <span className="absolute left-2 top-2 cursor-ew-resize rounded bg-black/60 px-2 py-1 text-xs text-white">Original</span>
                <span className="absolute right-2 top-2 cursor-ew-resize rounded bg-black/60 px-2 py-1 text-xs text-white">Processed</span>
            </div>
        </div>
    );
};

export default BeforeAfterComparisonC;
