import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";
import { validateImageUpload } from "@/lib/upload-validation";

function configureCloudinary() {
  if (
    !process.env.CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    throw new Error("Cloudinary ayarları eksik. .env.local dosyasını kontrol edin.");
  }

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

function getFolder(section: string) {
  const rootFolder = process.env.CLOUDINARY_FOLDER || "limia-dijital";
  return `${rootFolder}/${section}`;
}

export async function uploadImage(file: File, section: string) {
  configureCloudinary();
  validateImageUpload(file);

  const buffer = Buffer.from(await file.arrayBuffer());

  return new Promise<UploadApiResponse>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: getFolder(section),
        resource_type: "image",
        overwrite: false,
        timeout: 60_000,
      },
      (error, result) => {
        if (error || !result) {
          reject(
            error instanceof Error
              ? error
              : new Error("Görsel Cloudinary'e yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin."),
          );
          return;
        }

        resolve(result);
      },
    );

    stream.end(buffer);
  });
}

export async function deleteImage(publicId?: string | null) {
  if (!publicId) {
    return;
  }

  try {
    configureCloudinary();
    await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
  } catch {
    // Eski görsel silinemese de kayıt devam etsin.
  }
}

export function getUploadFile(formData: FormData, key = "imageFile") {
  const value = formData.get(key);

  if (!(value instanceof File) || value.size === 0) {
    return null;
  }

  validateImageUpload(value);
  return value;
}
