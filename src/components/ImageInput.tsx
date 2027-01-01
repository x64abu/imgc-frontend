import { useState, type ChangeEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { ImageState } from "../redux/image-reducer";
import {
    resetImage,
    setCurrentStage,
    setImageHeight,
    setImageName,
    setImageSize,
    setImageURL,
    setImageWidth,
} from "../redux/image-reducer";

const ImageInputC = () => {
    const dispatch = useDispatch();
    const { imageURL, outputURL } = useSelector((state: { image: ImageState }) => state.image);
    const [error, setError] = useState("");

    const storeImageInfo = async (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        setError("");
        if (!file) return;
        if (!["image/png", "image/jpeg", "image/webp", "image/avif"].includes(file.type)) {
            setError("Choose a JPEG, PNG, WebP, or AVIF image.");
            return;
        }

        try {
            const bitmap = await createImageBitmap(file);
            const width = bitmap.width;
            const height = bitmap.height;
            bitmap.close();

            if (imageURL) URL.revokeObjectURL(imageURL);
            if (outputURL) URL.revokeObjectURL(outputURL);
            const imageObjectURL = URL.createObjectURL(file);
            dispatch(resetImage());
            dispatch(setImageURL(imageObjectURL));
            dispatch(setImageName(file.name));
            dispatch(setImageSize(file.size));
            dispatch(setImageWidth(width));
            dispatch(setImageHeight(height));
            dispatch(setCurrentStage("Confirm"));
        } catch {
            setError("This image could not be opened by your browser.");
        }
    };

    return (
        <div className="flex flex-col items-center gap-3 text-center">
            <label
                htmlFor="dropzone-file"
                className="flex min-h-56 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-500 px-5 py-8 dark:border-[#8f8d8de0]"
            >
                <svg className="mb-4 h-8 w-8 text-gray-500 dark:text-[#919191]" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 16">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2" />
                </svg>
                <span className="text-sm text-gray-600 dark:text-[#b3b3b3]">
                    <strong>Click to upload</strong> or drag and drop
                </span>
                <span className="mt-2 text-xs text-gray-500 dark:text-[#919191]">JPEG, PNG, WebP, or AVIF</span>
                <input
                    id="dropzone-file"
                    type="file"
                    className="sr-only"
                    accept="image/png,image/jpeg,image/webp,image/avif"
                    onChange={storeImageInfo}
                />
            </label>
            {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
        </div>
    );
};

export default ImageInputC;
