// useStorage hook
import { useState } from 'react';

export const useStorage = () => {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState(null);

  const uploadFile = async (file) => {
    try {
      // Simulate file upload
      setUploadProgress(0);
      for (let i = 0; i <= 100; i += 10) {
        await new Promise((resolve) => setTimeout(resolve, 100));
        setUploadProgress(i);
      }
      return { success: true, url: 'https://example.com/uploaded-file' };
    } catch (error) {
      setUploadError(error);
      return { success: false, error };
    }
  };

  return { uploadFile, uploadProgress, uploadError };
};
