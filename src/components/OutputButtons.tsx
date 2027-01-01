import { ArrowsAltOutlined, DownloadOutlined, ReloadOutlined } from "@ant-design/icons";
import { Button, ConfigProvider, Image } from "antd";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { ImageState, OutputFormat } from "../redux/image-reducer";
import newInputHandler from "../utils/new-input-handler";

const extensions: Record<OutputFormat, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/avif": "avif",
};

const OutputButtonsC = () => {
    const dispatch = useDispatch();
    const { imageName, imageURL, outputURL, outputFormat } =
        useSelector((state: { image: ImageState }) => state.image);
    const [visiblePreview, setVisiblePreview] = useState(false);
    const downloadName = `compressed-${imageName.replace(/\.[^.]+$/, "")}.${extensions[outputFormat]}`;

    return (
        <ConfigProvider theme={{
            components: {
                Button: {
                    colorPrimary: "rgba(107, 114, 128, 0.9)",
                    colorPrimaryHover: "rgb(107, 114, 128)",
                    colorPrimaryActive: "rgb(74, 80, 91)",
                    colorPrimaryBorder: "rgb(107, 114, 128)",
                },
            },
        }}>
            <div className="flex w-full flex-wrap justify-center gap-2">
                <a href={outputURL ?? undefined} download={downloadName}>
                    <Button type="primary" icon={<DownloadOutlined />}>Download</Button>
                </a>
                <Button type="primary" icon={<ArrowsAltOutlined />} onClick={() => setVisiblePreview(true)}>
                    Show Here
                </Button>
                {outputURL && (
                    <Image
                        preview={{ visible: visiblePreview, scaleStep: 0.2, src: outputURL, onVisibleChange: setVisiblePreview }}
                        src={outputURL}
                        alt={downloadName}
                        className="hidden"
                    />
                )}
            </div>
            <div className="mt-3 flex w-full justify-center">
                <Button
                    type="primary"
                    icon={<ReloadOutlined />}
                    onClick={() => newInputHandler(dispatch, imageURL, outputURL)}
                >
                    Compress another image
                </Button>
            </div>
        </ConfigProvider>
    );
};

export default OutputButtonsC;
