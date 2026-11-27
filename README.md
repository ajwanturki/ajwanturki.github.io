# Ajwan Turki Portfolio

A static, bilingual portfolio. The CV page uses the browser's native PDF viewer, with direct open and download links.

## Local preview

From the project directory, start a loopback-only HTTP server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000` in a browser. Use HTTP rather than opening `index.html` with `file://`; PDF requests and browser features are restricted or handled inconsistently when loaded from local files.

On macOS, you can also double-click [Start Website.command](<./Start Website.command>) to start the server and open the site.

## Deployment

Deploy the site files together while preserving their relative paths. The original `Ajwan-Turki-CV.pdf` must remain beside `cv.html`.
