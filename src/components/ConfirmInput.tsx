import { useDispatch, useSelector } from "react-redux";
import type { ChangeEvent } from "react";
import type { ImageState, OutputFormat, ResizeMode, TargetUnit } from "../redux/image-reducer";
import { setImageOptions } from "../redux/image-reducer";
import ImageInfoC from "./ImageInfo";
import RangeSliderC from "./RangeSlider";
import ConfirmButtonsC from "./ConfirmButtons";

const fieldClass = "rounded border border-gray-400 bg-transparent px-2 py-1.5 text-sm text-gray-900 dark:border-gray-600 dark:text-gray-100";
const optionClass = "bg-white text-gray-900 dark:bg-[#18181b] dark:text-gray-100";

const ConfirmInputC = () => {
    const dispatch = useDispatch();
    const {
        outputFormat,
        resizeMode,
        resizeWidth,
        resizeHeight,
        resizePercent,
        lockAspectRatio,
        targetEnabled,
        targetSize,
        targetUnit,
        resizeToTarget,
        imageWidth,
        imageHeight,
    } = useSelector((state: { image: ImageState }) => state.image);
    const setOptions = (options: Partial<ImageState>) => dispatch(setImageOptions(options));

    const setDimensions = (dimension: "width" | "height", value: number) => {
        const next = Math.min(16384, Math.max(1, value || 1));
        if (dimension === "width") {
            setOptions({
                resizeWidth: next,
                ...(lockAspectRatio && imageWidth > 0
                    ? { resizeHeight: Math.max(1, Math.round(next * imageHeight / imageWidth)) }
                    : {}),
            });
        } else {
            setOptions({
                resizeHeight: next,
                ...(lockAspectRatio && imageHeight > 0
                    ? { resizeWidth: Math.max(1, Math.round(next * imageWidth / imageHeight)) }
                    : {}),
            });
        }
    };

    const changeNumber = (
        event: ChangeEvent<HTMLInputElement>,
        key: "resizeWidth" | "resizeHeight" | "resizePercent" | "targetSize"
    ) => {
        const value = Number(event.target.value);
        setOptions({ [key]: Number.isFinite(value) ? value : 1 });
    };

    return (
        <section className="w-full text-gray-900 dark:text-gray-100">
            <ImageInfoC />
            <div className="mx-auto w-full max-w-lg space-y-4">
                <div className="space-y-1.5">
                    <label htmlFor="output-format" className="block text-sm font-medium">Output format</label>
                    <select
                        id="output-format"
                        className={`${fieldClass} w-full`}
                        value={outputFormat}
                        onChange={(event) => setOptions({ outputFormat: event.target.value as OutputFormat })}
                    >
                        <option className={optionClass} value="image/jpeg">JPEG</option>
                        <option className={optionClass} value="image/png">PNG (transparency)</option>
                        <option className={optionClass} value="image/webp">WebP (transparency)</option>
                        <option className={optionClass} value="image/avif">AVIF (transparency)</option>
                    </select>
                </div>

                {outputFormat !== "image/png" && <RangeSliderC />}
                {outputFormat === "image/png" && (
                    <p className="text-xs text-gray-500 dark:text-[#b3b3b3]">
                        PNG is lossless; quality adjustment is available for JPEG, WebP, and AVIF.
                    </p>
                )}

                <div className="space-y-2">
                    <label htmlFor="resize-mode" className="block text-sm font-medium">Resize</label>
                    <select
                        id="resize-mode"
                        className={`${fieldClass} w-full`}
                        value={resizeMode}
                        onChange={(event) => {
                            const mode = event.target.value as ResizeMode;
                            setOptions({
                                resizeMode: mode,
                                ...(mode === "dimensions" && !resizeWidth && !resizeHeight
                                    ? { resizeWidth: imageWidth, resizeHeight: imageHeight }
                                    : {}),
                            });
                        }}
                    >
                        <option className={optionClass} value="original">Keep original dimensions</option>
                        <option className={optionClass} value="dimensions">Custom width and height</option>
                        <option className={optionClass} value="percentage">Resize by percentage</option>
                    </select>
                    {resizeMode === "dimensions" && (
                        <div className="flex flex-wrap items-end gap-3">
                            <label className="flex flex-1 flex-col gap-1 text-xs">
                                Width (px)
                                <input
                                    type="number"
                                    min="1"
                                    max="16384"
                                    className={fieldClass}
                                    value={resizeWidth || imageWidth}
                                    onChange={(event) => setDimensions("width", Number(event.target.value))}
                                />
                            </label>
                            <label className="flex flex-1 flex-col gap-1 text-xs">
                                Height (px)
                                <input
                                    type="number"
                                    min="1"
                                    max="16384"
                                    className={fieldClass}
                                    value={resizeHeight || imageHeight}
                                    onChange={(event) => setDimensions("height", Number(event.target.value))}
                                />
                            </label>
                            <label className="mb-2 flex items-center gap-2 text-xs">
                                <input
                                    type="checkbox"
                                    checked={lockAspectRatio}
                                    onChange={(event) => setOptions({ lockAspectRatio: event.target.checked })}
                                />
                                Lock ratio
                            </label>
                        </div>
                    )}
                    {resizeMode === "percentage" && (
                        <label className="flex max-w-40 flex-col gap-1 text-xs">
                            Scale (%)
                            <input
                                type="number"
                                min="1"
                                max="1000"
                                className={fieldClass}
                                value={resizePercent}
                                onChange={(event) => setOptions({ resizePercent: Math.min(1000, Math.max(1, Number(event.target.value) || 1)) })}
                            />
                        </label>
                    )}
                </div>

                <div className="space-y-2 border-t border-gray-300 pt-3 dark:border-gray-700">
                    <label className="flex items-center gap-2 text-sm font-medium">
                        <input
                            type="checkbox"
                            checked={targetEnabled}
                            onChange={(event) => setOptions({ targetEnabled: event.target.checked })}
                        />
                        Target file size
                    </label>
                    {targetEnabled && (
                        <div className="space-y-2">
                            <div className="flex gap-2">
                                <input
                                    aria-label="Maximum output file size"
                                    type="number"
                                    min="0.1"
                                    step="any"
                                    className={`${fieldClass} min-w-0 flex-1`}
                                    value={targetSize}
                                    onChange={(event) => changeNumber(event, "targetSize")}
                                />
                                <select
                                    aria-label="Target size unit"
                                    className={fieldClass}
                                    value={targetUnit}
                                    onChange={(event) => setOptions({ targetUnit: event.target.value as TargetUnit })}
                                >
                                    <option className={optionClass}>KB</option>
                                    <option className={optionClass}>MB</option>
                                </select>
                            </div>
                            <label className="flex items-center gap-2 text-xs text-gray-600 dark:text-[#b3b3b3]">
                                <input
                                    type="checkbox"
                                    checked={resizeToTarget}
                                    onChange={(event) => setOptions({ resizeToTarget: event.target.checked })}
                                />
                                Reduce dimensions if needed to reach the target
                            </label>
                        </div>
                    )}
                </div>
            </div>
            <ConfirmButtonsC />
        </section>
    );
};

export default ConfirmInputC;
