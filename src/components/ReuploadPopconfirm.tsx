import { ExclamationOutlined } from "@ant-design/icons";
import { Button, ConfigProvider, Popconfirm } from "antd";
import { useDispatch, useSelector } from "react-redux";
import type { ImageState } from "../redux/image-reducer";
import { setErrorMessage, setIsFailed } from "../redux/image-reducer";

const ReuploadPopconfirmC = () => {
  const dispatch = useDispatch();
  const errorMessage = useSelector((state: { image: ImageState }) => state.image.errorMessage);

  return (
    <>
      <p className="mb-3 text-center text-sm text-red-600 dark:text-red-400" role="alert">
        {errorMessage || "Image processing failed."}
      </p>
      <ConfigProvider
        theme={{
          components: {
            Popconfirm: {
              colorWarning: "rgb(253, 116, 116)"
            }
          }
        }}
      >
        <Popconfirm
          title="Processing failed"
          description="Retry with these settings?"
          onConfirm={() => {
            dispatch(setErrorMessage(""));
            dispatch(setIsFailed(false));
          }}
          okText="Yes"
          cancelText="No"
        >
          <Button danger shape="circle" icon={<ExclamationOutlined />} />
        </Popconfirm>
      </ConfigProvider >
    </>
  );
}

export default ReuploadPopconfirmC;