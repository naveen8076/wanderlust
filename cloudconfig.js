// cloudConfig.js
const cloudinary = require("cloudinary").v2;
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// sanity check (optional but useful)
["CLOUD_NAME","CLOUD_API_KEY","CLOUD_API_SECRET"].forEach(k=>{
  if(!process.env[k]) console.warn(`[cloudConfig] Missing ENV ${k}`);
});

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

// ensure local uploads dir exists (Windows/OneDrive me helpful)
const UPLOAD_DIR = path.join(__dirname, "uploads");
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// Multer temp storage before Cloudinary
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, UPLOAD_DIR),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({
  storage,
  // optional: sirf images allow
  fileFilter: (req, file, cb) => {
    const ok = /jpeg|jpg|png|webp/.test(path.extname(file.originalname).toLowerCase());
    cb(ok ? null : new Error("Only images are allowed"), ok);
  },
});

// upload to Cloudinary and delete local file
const uploadToCloudinary = async (filePath, folder="wanderlust_DEV") => {
  const result = await cloudinary.uploader.upload(filePath, { folder });
  try { fs.unlinkSync(filePath); } catch(e) {}
  return result;
};

module.exports = { cloudinary, upload, uploadToCloudinary };
