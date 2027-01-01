## Image Compressor - FrontEnd

**Local image compression and conversion UI with React, Ant Design, and Tailwind CSS**

Images are processed locally in the browser; no backend or image upload is required. Choose JPEG, PNG, WebP, or AVIF output, adjust quality, resize by dimensions or percentage, and compare the original and processed images before downloading. Target file sizes can be specified in KB or MB; if requested, dimensions are reduced when quality adjustment alone cannot meet the target.

Format support depends on the current browser's canvas encoder. If a requested output format is unavailable, the app reports that instead of silently producing a file with a mismatched format or extension. PNG, WebP, and AVIF preserve transparency; JPEG uses a white background.

<div align="center">

![](preview.png)


https://github.com/sudospaes/imgc-frontend/assets/79229394/14981251-f6a4-4551-a858-6dd36fbe4cde
