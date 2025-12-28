import { useState } from 'react';
import { uploadAPI } from '../services/api';

export const useImageUpload = () => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadImage = async (file: File): Promise<string> => {
    try {
      setUploading(true);
      setError(null);

      // Validate file
      if (!file.type.startsWith('image/')) {
        throw new Error('Harap pilih file gambar yang valid (JPG, PNG, WebP)');
      }

      if (file.size > 5 * 1024 * 1024) {
        throw new Error('Ukuran file terlalu besar. Maksimal 5MB');
      }

      const imageUrl = await uploadAPI.uploadImage(file);
      return imageUrl;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to upload image';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setUploading(false);
    }
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = () => reject(new Error('Failed to read file'));
      reader.readAsDataURL(file);
    });
  };

  return {
    uploading,
    error,
    uploadImage,
    convertToBase64,
  };
};