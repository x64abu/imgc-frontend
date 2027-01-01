import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type OutputFormat = "image/jpeg" | "image/png" | "image/webp" | "image/avif";
export type ResizeMode = "original" | "dimensions" | "percentage";
export type TargetUnit = "KB" | "MB";

export interface ImageOptions {
    outputFormat: OutputFormat;
    qualityValue: number;
    resizeMode: ResizeMode;
    resizeWidth: number;
    resizeHeight: number;
    resizePercent: number;
    lockAspectRatio: boolean;
    targetEnabled: boolean;
    targetSize: number;
    targetUnit: TargetUnit;
    resizeToTarget: boolean;
}

export interface ImageState extends ImageOptions {
    imageURL: string | null;
    outputURL: string | null;
    imageName: string;
    imageSize: number;
    outputSize: number;
    imageWidth: number;
    imageHeight: number;
    outputWidth: number;
    outputHeight: number;
    currentStage: "Input" | "Confirm" | "Compress" | "Output";
    isFailed: boolean;
    errorMessage: string;
    achievedQuality: number;
    targetMet: boolean | null;
    resizedForTarget: boolean;
}

const initialState: ImageState = {
    imageURL: null,
    outputURL: null,
    imageName: "",
    imageSize: 0,
    outputSize: 0,
    imageWidth: 0,
    imageHeight: 0,
    outputWidth: 0,
    outputHeight: 0,
    qualityValue: 60,
    outputFormat: "image/jpeg",
    resizeMode: "original",
    resizeWidth: 0,
    resizeHeight: 0,
    resizePercent: 100,
    lockAspectRatio: true,
    targetEnabled: false,
    targetSize: 200,
    targetUnit: "KB",
    resizeToTarget: false,
    currentStage: "Input",
    isFailed: false,
    errorMessage: "",
    achievedQuality: 60,
    targetMet: null,
    resizedForTarget: false,
};

export const imageSlice = createSlice({
    name: "image",
    initialState,
    reducers: {
        setImageURL: (state, action: PayloadAction<string | null>) => {
            state.imageURL = action.payload;
        },
        setImageName: (state, action: PayloadAction<string>) => {
            state.imageName = action.payload;
        },
        setImageSize: (state, action: PayloadAction<number>) => {
            state.imageSize = action.payload;
        },
        setImageWidth: (state, action: PayloadAction<number>) => {
            state.imageWidth = action.payload;
        },
        setImageHeight: (state, action: PayloadAction<number>) => {
            state.imageHeight = action.payload;
        },
        setCurrentStage: (state, action: PayloadAction<ImageState["currentStage"]>) => {
            state.currentStage = action.payload;
        },
        setOutputURL: (state, action: PayloadAction<string | null>) => {
            state.outputURL = action.payload;
        },
        setOutputSize: (state, action: PayloadAction<number>) => {
            state.outputSize = action.payload;
        },
        setOutputDimensions: (state, action: PayloadAction<{ width: number; height: number }>) => {
            state.outputWidth = action.payload.width;
            state.outputHeight = action.payload.height;
        },
        setQualityValue: (state, action: PayloadAction<number>) => {
            state.qualityValue = action.payload;
        },
        setImageOptions: (state, action: PayloadAction<Partial<ImageOptions>>) => {
            Object.assign(state, action.payload);
        },
        setIsFailed: (state, action: PayloadAction<boolean>) => {
            state.isFailed = action.payload;
        },
        setErrorMessage: (state, action: PayloadAction<string>) => {
            state.errorMessage = action.payload;
        },
        setCompressionResult: (
            state,
            action: PayloadAction<{ achievedQuality: number; targetMet: boolean | null; resizedForTarget: boolean }>
        ) => {
            state.achievedQuality = action.payload.achievedQuality;
            state.targetMet = action.payload.targetMet;
            state.resizedForTarget = action.payload.resizedForTarget;
        },
        resetImage: () => initialState,
    },
});

export const {
    setImageURL,
    setOutputSize,
    setImageName,
    setImageSize,
    setImageWidth,
    setImageHeight,
    setCurrentStage,
    setOutputURL,
    setOutputDimensions,
    setQualityValue,
    setImageOptions,
    setIsFailed,
    setErrorMessage,
    setCompressionResult,
    resetImage,
} = imageSlice.actions;

export default imageSlice.reducer;
