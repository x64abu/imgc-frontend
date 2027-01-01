import { Spin } from "antd";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import compressImage from "../utils/image-compressor";
import {
    setCurrentStage,
    setIsFailed,
    setOutputSize,
    setOutputURL,
} from "../redux/image-reducer";
import ReuploadPopconfirmC from "./ReuploadPopconfirm";


const CompressionProgressC = () => {
    const { imageURL, qualityValue, isFailed } = useSelector((state: any) => state.image)
    const dispatch = useDispatch()

    useEffect(() => {
        if (isFailed || !imageURL) return;

        let cancelled = false;

        compressImage(imageURL, qualityValue)
            .then((blob) => {
                if (cancelled) return;
                const outputURL = URL.createObjectURL(blob);
                dispatch(setOutputURL(outputURL));
                dispatch(setOutputSize(blob.size));
                dispatch(setCurrentStage("Output"));
            })
            .catch(() => {
                if (!cancelled) dispatch(setIsFailed(true));
            });

        return () => {
            cancelled = true;
        };
    }, [dispatch, imageURL, isFailed, qualityValue])

    return isFailed
        ? <ReuploadPopconfirmC />
        : <div className="mt-2 flex flex-col items-center gap-2">
            <Spin size="large" />
            <span className="text-sm text-gray-500 dark:text-[#b3b3b3]">Compressing</span>
        </div>;
}

export default CompressionProgressC;