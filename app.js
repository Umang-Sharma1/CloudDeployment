const express = require("express");
const { upload } = require("./configMulter");

const cors = require("cors");
const app = express();

const { uploadUser } = require("./controllers/registerController");

app.use(cors());

app.get("/health", (req, res) => {
  return res.status(200).json({
    message: "OK",
  });
});

app.post("/upload-excel", upload.single("file"), uploadUser);

app.post("/process", (req, res) => {
  // this route will be responsible for processing the excel file and stored the fields to our mongodb
  // all validation will be done here
  // then store in db
});
module.exports = app;
