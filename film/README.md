# Welcome film

Source of `public/intro/press-*.mp4`: a three.js scene, rendered frame by frame. Not part of the site build.

To render again (needs Chrome, ffmpeg and Node), in this folder:

```
npm i --no-save three
cp ../node_modules/@fontsource-variable/space-grotesk/files/space-grotesk-latin-wght-normal.woff2 font.woff2
node rec.mjs 1280 720 fw && node rec.mjs 720 1280 ft
ffmpeg -framerate 30 -i fw/%04d.jpg -c:v libx264 -preset veryslow -crf 26 -pix_fmt yuv420p -movflags +faststart ../public/intro/press-wide.mp4
ffmpeg -framerate 30 -i ft/%04d.jpg -c:v libx264 -preset veryslow -crf 27 -pix_fmt yuv420p -movflags +faststart ../public/intro/press-tall.mp4
```

The Chrome path is set in `rec.mjs`.
