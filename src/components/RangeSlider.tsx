import { ConfigProvider, Slider } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { setQualityValue } from "../redux/image-reducer";
import type { ImageState } from "../redux/image-reducer";


const RangeSliderC = () => {
    const dispatch = useDispatch()
    const { qualityValue } = useSelector((state: { image: ImageState }) => state.image)

    const setQuality = (newValue: number | null) => {
        if (newValue !== null) dispatch(setQualityValue(newValue))
    };

    return (
        <div className="mb-3 w-full no-transition">
            <div className="mb-1 flex items-center justify-between text-sm">
                <label htmlFor="quality-slider">Quality</label>
                <span className="text-gray-500 dark:text-[#b3b3b3]">{qualityValue}%</span>
            </div>
            <ConfigProvider theme={{
                components: {
                    Slider: {
                        handleSizeHover: 10,
                        handleLineWidthHover: 2,
                        handleColor: '#6b7280',
                        trackBg: '#6b7280',
                        dotActiveBorderColor: '#6b7280',
                        handleActiveColor: '#6b7280',
                        trackHoverBg: '#6b7280',
                        colorPrimaryBorderHover: '#6b7280'
                    },
                },
            }}>
                <Slider
                    id="quality-slider"
                    min={1}
                    max={95}
                    value={qualityValue}
                    onChange={setQuality}
                    className="w-full"
                    handleStyle={{}}
                    tooltip={{ formatter: null }}
                />
            </ConfigProvider>
        </div>
    );
}

export default RangeSliderC;