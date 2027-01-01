import { resetImage } from "../redux/image-reducer";

function newInputHandler(
    dispatch: (action: ReturnType<typeof resetImage>) => unknown,
    inputURL: string | null,
    outputURL: string | null
) {
    if (inputURL) URL.revokeObjectURL(inputURL);
    if (outputURL) URL.revokeObjectURL(outputURL);
    dispatch(resetImage());
}

export default newInputHandler;