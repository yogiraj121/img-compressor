// utils/compress.js
const sharp = require("sharp");
const path = require("path");

async function compressImage(inputPath) {
  const ext = path.extname(inputPath);                         // keep same extension
  const outputPath = inputPath.replace(ext, `-compressed${ext}`);

  await sharp(inputPath)
    .resize(800)      // resize to 1000px width
    .jpeg({ quality: 90 })        // compress to 70% quality
    .toFile(outputPath);

  return outputPath;
}


module.exports = { compressImage };