import { useDispatch, useSelector } from "react-redux";
import type { ImageState } from "../redux/image-reducer";
import { resetImage, setCurrentStage, setErrorMessage, setIsFailed } from "../redux/image-reducer";
import { Button, ConfigProvider } from "antd";
import { CloseOutlined, FileZipOutlined } from "@ant-design/icons";

const ConfirmButtonsC = () => {
    const dispatch = useDispatch();
    const { imageURL, outputURL } = useSelector((state: { image: ImageState }) => state.image);
    const cancel = () => {
        if (imageURL) URL.revokeObjectURL(imageURL);
        if (outputURL) URL.revokeObjectURL(outputURL);
        dispatch(resetImage());
    };
    const startCompression = () => {
        dispatch(setErrorMessage(""));
        dispatch(setIsFailed(false));
        dispatch(setCurrentStage("Compress"));
    };
    return (
        <>
            <div className="mt-4 flex w-full justify-center gap-2">
                <ConfigProvider theme={{
                    components: {
                        Button: {
                            colorPrimary: 'rgba(107, 114, 128, 0.9)',
                            colorPrimaryHover: 'rgb(107, 114, 128)',
                            colorPrimaryActive: 'rgb(74, 80, 91)',
                            colorPrimaryBorder: 'rgb(107, 114, 128)',
                        }
                    }
                }}>
                    <Button type="primary" icon={<FileZipOutlined />} onClick={startCompression}>
                        Compress
                    </Button>
                    <Button type="primary" icon={<CloseOutlined />} onClick={cancel}>
                        Cancel
                    </Button>

                </ConfigProvider>
            </div >
        </>
    );
}
export default ConfirmButtonsC;