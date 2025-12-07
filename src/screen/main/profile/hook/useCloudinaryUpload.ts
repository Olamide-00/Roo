import { useState } from "react";

export const useCloudinaryUpload = () => {
  const [uploading, setUploading] = useState(false);

  const uploadImage = async (imageUri: string): Promise<string | null> => {
    setUploading(true);

    try {
      const formData = new FormData();

      formData.append("file", {
        uri: imageUri,
        type: "image/jpeg",
        name: "upload.jpg",
      } as any);

      formData.append("upload_preset", "profile_images");
      formData.append("folder", "profile_images");

      const response = await fetch(
        "https://api.cloudinary.com/v1_1/dzqrnol73/image/upload",
        {
          method: "POST",
          body: formData,
        },
      );

      const data = await response.json();

      if (data.secure_url) {
        return data.secure_url;
      }

      return null;
    } catch (error) {
      console.error("Upload error:", error);
      return null;
    } finally {
      setUploading(false);
    }
  };

  return {
    uploadImage,
    uploading,
  };
};
