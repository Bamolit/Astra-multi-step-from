"use client";

import React, { useEffect, useRef, useState } from "react";
import { Field } from "@base-ui/react";
import { CloudUpload, X } from "lucide-react";

type ProfileImageInputProps = {
  onChange?: (file: File | null) => void;
};

export const ProfileImageInput = ({ onChange }: ProfileImageInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const applyFile = (selectedFile: File | null) => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    if (!selectedFile) {
      setFile(null);
      setPreviewUrl(null);
      onChange?.(null);
      return;
    }

    const nextUrl = URL.createObjectURL(selectedFile);
    setFile(selectedFile);
    setPreviewUrl(nextUrl);
    onChange?.(selectedFile);
  };

  const handleOpenPicker = () => {
    inputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    applyFile(event.target.files?.[0] ?? null);
  };

  const handleDrop = (event: React.DragEvent<HTMLButtonElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const droppedFile = event.dataTransfer.files?.[0] ?? null;
    if (droppedFile && droppedFile.type.startsWith("image/")) {
      applyFile(droppedFile);
    }
  };

  const handleClear = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
    applyFile(null);
  };

  return (
    <Field.Root className="flex w-full flex-col gap-1.5">
      <Field.Label className="text-sm font-medium text-[#CAD5E2]">Profile photo</Field.Label>

      <input ref={inputRef} type="file" name="profileImage" accept="image/jpeg,image/png,image/webp" onChange={handleFileChange} className="hidden" />

      {!file ? (
        <button
          type="button"
          onClick={handleOpenPicker}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`flex h-28 w-full flex-col items-center justify-center gap-2 rounded-xl border border-dashed transition ${
            isDragging ? "border-purple-400 bg-[#34253F]/70" : "border-[#CAD5E2]/35 hover:border-[#CAD5E2]/60 "
          }`}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-[#CAD5E2]">
            <CloudUpload className="h-5 w-5" />
          </div>
          <span className="text-sm font-medium text-[#CAD5E2]">Choose a photo</span>
        </button>
      ) : (
        <div className="flex w-full items-center justify-between gap-4 rounded-xl border border-[#CAD5E2]/35 bg-[#34253F]/45 px-4 py-3 backdrop-blur-md">
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <button
              type="button"
              onClick={handleOpenPicker}
              className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#CAD5E2]/30 bg-[#34253F]"
              aria-label="Choose another profile photo"
            >
              {previewUrl && <img src={previewUrl} alt={file.name} className="h-full w-full object-cover" />}
            </button>

            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium text-white">{file.name}</div>
              <button type="button" onClick={handleOpenPicker} className="mt-1 text-left text-sm text-[#CAD5E2] transition hover:text-white">
                Choose another photo
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={handleClear}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#CAD5E2] transition hover:bg-white/10 hover:text-white"
            aria-label="Remove selected photo"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <Field.Description className="text-xs font-medium text-[#CAD5E2]/80">Choose a profile image.</Field.Description>
    </Field.Root>
  );
};
