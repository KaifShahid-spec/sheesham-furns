"use client";

import { useState, useRef } from "react";
import { API_URL } from "@/lib/constants";

interface ImageUploaderProps {
  onImagesChange: (urls: string[]) => void;
  maxImages?: number;
}

export default function ImageUploader({
  onImagesChange,
  maxImages = 5,
}: ImageUploaderProps) {
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (images.length + files.length > maxImages) {
      setError(`Maximum ${maxImages} images allowed`);
      return;
    }

    setUploading(true);
    setError(null);

    const newUrls: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];

      // Validate type
      if (!file.type.startsWith("image/")) {
        setError("Only image files allowed (JPG, PNG, WebP)");
        continue;
      }

      // Validate size: 2 MB
      if (file.size > 2 * 1024 * 1024) {
        setError(
          `File too large: ${(file.size / (1024 * 1024)).toFixed(1)} MB. Max 2 MB per image.`
        );
        continue;
      }

      // Upload
      const formData = new FormData();
      formData.append("file", file);

      try {
        const response = await fetch(
          `${API_URL}/api/uploads/image?folder=custom-designs`,
          {
            method: "POST",
            body: formData,
          }
        );

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(errorData.error || "Upload failed");
        }

        const data = await response.json();
        if (data.url) {
          newUrls.push(data.url);
        }
      } catch (err: unknown) {
        console.error("Upload error:", err);
        const errorMessage =
          err instanceof Error ? err.message : "Failed to upload image";
        setError(errorMessage);
      }
    }

    const updatedImages = [...images, ...newUrls];
    setImages(updatedImages);
    onImagesChange(updatedImages);
    setUploading(false);

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleRemove = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
    onImagesChange(updated);
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Reference Images ({images.length}/{maxImages})
      </label>

      {/* Uploaded Images */}
      {images.length > 0 && (
        <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mb-3">
          {images.map((url, idx) => (
            <div
              key={idx}
              className="relative aspect-square bg-gray-100 rounded overflow-hidden group"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${url})` }}
              />
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="absolute top-1 right-1 w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Remove image"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Upload Button */}
      {images.length < maxImages && (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={handleFileSelect}
            className="hidden"
            id="image-upload"
          />
          <label
            htmlFor="image-upload"
            className={`inline-flex items-center gap-2 px-4 py-2 border-2 border-dashed border-gray-300 rounded cursor-pointer hover:border-amber-700 hover:bg-stone-50 transition-colors ${
              uploading ? "opacity-50 cursor-wait" : ""
            }`}
          >
            {uploading ? (
              <>
                <div className="w-4 h-4 border-2 border-amber-700 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-sm text-gray-600">Uploading...</span>
              </>
            ) : (
              <>
                <svg
                  className="w-5 h-5 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                <span className="text-sm text-gray-600">
                  Add images (max {maxImages}, 2 MB each)
                </span>
              </>
            )}
          </label>
        </div>
      )}

      {/* Error */}
      {error && <p className="text-sm text-red-600 mt-2">{error}</p>}

      <p className="text-xs text-gray-500 mt-2">
        Share reference photos of the design you want. JPG, PNG, WebP accepted
        (max 2 MB per image).
      </p>
    </div>
  );
}