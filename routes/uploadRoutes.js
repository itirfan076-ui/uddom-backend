const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();

// 1. Storage Configuration
const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/'); // ছবি কোথায় সেভ হবে
  },
  filename(req, file, cb) {
    // ছবির নাম হবে: fieldname-date.extension (duplicate নাম এড়াতে)
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  }
});

// 2. File Filter (Only Images)
function checkFileType(file, cb) {
  const filetypes = /jpg|jpeg|png/;
  const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = filetypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb('Images only!');
  }
}

const upload = multer({
  storage,
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
});

// 3. The Route
// @route POST /api/upload
router.post('/', upload.single('image'), (req, res) => {
  res.send(`/${req.file.path.replace(/\\/g, "/")}`); // Returns the path e.g., /uploads/image-123.jpg
});

module.exports = router;