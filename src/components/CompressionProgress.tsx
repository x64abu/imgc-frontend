import { Spin } from "antd";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { ImageState } from "../redux/image-reducer";
import compressImage from "../utils/image-compressor";
import {
    setCompressionResult,
    setCurrentStage,
    setErrorMessage,
    setIsFailed,
    setOutputDimensions,
    setOutputSize,
    setOutputURL,
} from "../redux/image-reducer";
import ReuploadPopconfirmC from "./ReuploadPopconfirm";

const CompressionProgressC = () => {
    const image = useSelector((state: { image: ImageState }) => state.image);
    const dispatch = useDispatch();

    useEffect(() => {
        if (image.isFailed || !image.imageURL) return;

        let cancelled = false;
        compressImage(image.imageURL, image.imageWidth, image.imageHeight, image)
            .then((result) => {
                if (cancelled) return;
                const outputURL = URL.createObjectURL(result.blob);
                if (image.outputURL) URL.revokeObjectURL(image.outputURL);
                dispatch(setOutputURL(outputURL));
                dispatch(setOutputSize(result.blob.size));
                dispatch(setOutputDimensions({ width: result.width, height: result.height }));
                dispatch(setCompressionResult({
                    achievedQuality: result.quality,
                    targetMet: result.targetMet,
                    resizedForTarget: result.resizedForTarget,
                }));
                dispatch(setCurrentStage("Output"));
            })
            .catch((error: unknown) => {
                if (cancelled) return;
                dispatch(setErrorMessage(error instanceof Error ? error.message : "Image processing failed."));
                dispatch(setIsFailed(true));
            });

        return () => {
            cancelled = true;
        };
    }, [dispatch, image]);

    return image.isFailed
        ? <ReuploadPopconfirmC />
        : <div className="flex flex-col items-center gap-3 py-4">
            <Spin size="large" />
            <span className="text-sm text-gray-500 dark:text-[#b3b3b3]">Processing locally in your browser…</span>
        </div>;
};

export default CompressionProgressC;
