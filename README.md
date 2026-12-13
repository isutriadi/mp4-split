# MP4 Cutter

A static, browser-based MP4 trimming tool for GitHub Pages. Video files are processed locally in the browser using FFmpeg WebAssembly; they are not uploaded to a server.

Project URL: https://mp4cutter.sutriadi.com/  
Created by [sutriadi.com](https://sutriadi.com).

## Features

- Open an MP4 file or drag and drop it into the page.
- Preview, play/pause, seek, and step through the video frame by frame.
- Automatically identify portrait, landscape, or square video orientation.
- Play either the full video or only the selected start-to-end range.
- Set clip start/end using timeline handles, manual timestamps, or the current playhead.
- Queue multiple clips and export them individually.
- Choose **Precise cut** (re-encode) or **Fast cut** (stream copy; may align to keyframes).

## Run / deploy

Publish the `app` branch (root folder) with GitHub Pages. This is a static site and requires no application backend. The FFmpeg WebAssembly engine is loaded from jsDelivr on first use, so an internet connection is required to load the processing engine.

## Browser notes

- Processing happens on the user's device. Large files need sufficient available memory and CPU.
- Precise mode uses H.264 video and AAC audio encoding.
- Fast mode copies the original streams and may not cut at the exact requested frame because of keyframe boundaries.
- Keep this tab open until processing and downloads are complete.

## Project structure

- `index.html` — application shell
- `assets/css/style.css` — interface styles
- `assets/js/app.js` — player, timeline, and FFmpeg processing

## License

To be determined.
