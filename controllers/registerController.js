const { GetObjectCommand } = require("@aws-sdk/client-s3");
const { s3 } = require("../config");

const XLSX = require("xlsx");
const { createUser } = require("../services/userService");

const uploadUser = async (req, res) => {
  try {
    const fileDetails = req.file;

    // over here we can have Joi validation layer
    // convert the frontend coming details to match dbKey

    console.log("file details -----------------", fileDetails);

    const s3DataFetchCommand = new GetObjectCommand({
      Bucket: process.env.S3_BUCKET_NAME,
      Key: fileDetails.key,
    });

    const response = await s3.send(s3DataFetchCommand);

    const chunks = [];
    for await (const chunk of response.Body) {
      chunks.push(chunk);
    }
    const buffer = Buffer.concat(chunks);

    console.log("buffer is ---------", buffer);

    // Parse with XLSX
    const workbook = XLSX.read(buffer, { type: "buffer" });
    const sheetName = workbook.SheetNames[0];
    const data = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
    console.log("Parsed Excel Data:", data);

    // we will use insert many here to insert the data in register

    const createdUser = await createUser(data);

    return res.status(200).json({
      message: "File uploaded successfully!",
      length: createdUser.length,
    });
  } catch (error) {
    console.log(error);
  }
};

module.exports = { uploadUser };
