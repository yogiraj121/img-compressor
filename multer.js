const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure folders exist
const createFolders = () => {
  const dirs = ['./public/original', './public/compress', './public/both'];
  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  });
};
createFolders();

// Disk storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './public/original/');
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const now = new Date();
    const timestamp = now
      .toISOString()
      .replace(/T/, '_')   // replace 'T' with '_'
      .replace(/\..+/, '') // remove milliseconds and timezone
      .replace(/:/g, '-'); // replace ':' with '-'
    const uniqueSuffix = Math.round(Math.random() * 1e9);
    cb(null, `image-${timestamp}-${uniqueSuffix}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedExts = ['.jpg', '.jpeg', '.png', '.webp'];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedExts.includes(ext)) cb(null, true);
  else cb(new Error('Only image files are allowed!'));
};

const upload = multer({
  storage,
  fileFilter,
});

module.exports = upload;
