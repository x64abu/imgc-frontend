import { useSelector } from "react-redux";
import ImageInputC from "./ImageInput";
import ConfirmInputC from "./ConfirmInput";
import CompressC from "./Compress";
import OutputC from "./Output";

const MainC = () => {
    return (
        <main className="flex w-full flex-1 items-center justify-center px-4 py-6">
            <div className="w-full max-w-2xl rounded-lg border border-gray-400 p-5 dark:border-[#8f8d8de0] sm:p-7">
                <RenderCurrentStage />
            </div>
        </main>
    );
}

const RenderCurrentStage = () => {
    const { currentStage } = useSelector((state: any) => state.image)
    switch (currentStage) {
        case 'Input':
            return <ImageInputC />
        case 'Confirm':
            return <ConfirmInputC />
        case 'Compress':
            return <CompressC />
        case 'Output':
            return <OutputC />
    }
}

export default MainC;