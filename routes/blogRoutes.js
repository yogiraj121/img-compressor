const express = require("express");
const fs = require("fs");
const upload = require("../multer");
const Blog = require("../models/blogsModel");
const path = require("path");
const { compressImage } =  require("../utils/compress.js");


const router = express.Router();

/* ---------------- CREATE BLOG ---------------- */
router.post("/upload", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No image uploaded" });

    const sizeBefore = req.file.size;

    // Paths
    const filename = `${Date.now()}-${req.file.originalname}`;
    const compfilename = `compressed-${req.file.filename}`;
    const originalPath = req.file.path; // Multer already saved here
    const compressPath = path.join("./public/compress", compfilename);
    const bothOriginal = path.join("./public/both", "original-" + req.file.filename);
    const bothReduced = path.join("./public/both", "reduced-" + req.file.filename);

    // Compress image
    const reducedPath = await compressImage(originalPath);
    fs.renameSync(reducedPath, compressPath); // save compressed image

    // Save copies in both folder
    fs.copyFileSync(originalPath, bothOriginal);
    fs.copyFileSync(compressPath, bothReduced);

    // Save blog
    const blog = await Blog.create({
      title: req.body.title,
      content: req.body.content,
      imageOriginal: originalPath,
      imageReduced: compressPath,
    });

    const sizeAfter = fs.statSync(compressPath).size;

    res.json({
      message: "Blog created successfully",
      blog,
      sizeBefore: (sizeBefore / 1024 / 1024).toFixed(2) + " MB",
      sizeAfter: (sizeAfter / 1024 / 1024).toFixed(2) + " MB",
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


/* ---------------- UPDATE BLOG ---------------- */
router.patch("/update/:id", upload.single("image"), async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    // If new image uploaded
    if (req.file) {
      // Delete old images safely
      if (blog.imageOriginal && fs.existsSync(blog.imageOriginal))
        fs.unlinkSync(blog.imageOriginal);

      if (blog.imageReduced && fs.existsSync(blog.imageReduced))
        fs.unlinkSync(blog.imageReduced);

      // Compress new image
      const reducedPath = await compressImage(req.file.path);

      blog.imageOriginal = req.file.path;
      blog.imageReduced = reducedPath;
    }

    // Text updates
    blog.title = req.body.title || blog.title;
    blog.content = req.body.content || blog.content;

    await blog.save();

    res.json({
      message: "Blog updated successfully",
      blog,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports = router;
