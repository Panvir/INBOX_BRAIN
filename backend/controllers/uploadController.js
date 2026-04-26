import { Readable } from "node:stream";
import cloudinary from "../config/cloudinary.js";

function uploadBuffer(file) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "inbox-brain",
        resource_type: "auto",
        public_id: `${Date.now()}-${file.originalname.replace(/\.[^/.]+$/, "")}`
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    Readable.from(file.buffer).pipe(stream);
  });
}

export async function uploadFile(req, res) {
  if (!req.file) {
    return res.status(400).json({ error: "File is required." });
  }

  try {
    const result = await uploadBuffer(req.file);

    res.status(201).json({
      url: result.secure_url,
      publicId: result.public_id,
      resourceType: result.resource_type,
      originalName: req.file.originalname
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({ error: "Could not upload file." });
  }
}
