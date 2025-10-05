// here we wil config our multer

const multer = require("multer");
const path = require("path");

const multerS3 = require("multer-s3");
const { s3, s3Config } = require("./config");

const storage = multer.memoryStorage(); // storing in buffer not good idea if buffer got filled then later can lead
// to the issue of application down

const upload = multer({
  storage: multerS3({
    s3,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    region: process.env.AWS_REGION,
    dirname: "excels",
    bucket: process.env.S3_BUCKET_NAME,
    contentType: multerS3.AUTO_CONTENT_TYPE,

    key: (req, file, cb) => {
      cb(null, `${Date.now()}_${path.basename(file.originalname)}`);
    },
  }),

  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    // extension for file

    if (ext !== ".xls" && ext !== ".xlsx") {
      return cb(new Error("Only Excel files are allowed here "));
    }
    cb(null, true);
  },

  limits: {
    fileSize: 10 * 1024 * 1024, // 10 mb per file
  },
});

module.exports = { upload };
