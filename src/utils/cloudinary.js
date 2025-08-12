import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "my_cloud_name",
  api_key: process.env.CLOUDINARY_API_KEY || "my_api_key",
  api_secret: process.env.CLOUDINARY_API_SECRET || "my_api_secret",
});

const uploadOnCloudinary = async (filePath) => {
  try {
    if (!filePath) {
      throw new Error("File path is required for upload.");
    }
    // upload the file in cloudinary
    const response = await cloudinary.uploader.upload(filePath, {
      resource_type: "auto",
    });
    return response.secure_url;
  } catch (error) {
    fs.unlink(filePath);
    // remove the locally saved temporary file as the upload operation got failed
    return null;
  }
};

export { uploadOnCloudinary };
