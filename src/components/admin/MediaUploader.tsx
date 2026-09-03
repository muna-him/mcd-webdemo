import { useState, useRef } from "react";
import { UploadIcon, ImageIcon, XIcon, FileIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";
import { uploadFile } from "@/lib/upload";

interface MediaUploaderProps {
  value?: string;
  onChange: (url: string) => void;
  accept?: string;
}

export function MediaUploader({
  value,
  onChange,
  accept = "image/*",
}: MediaUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const isImage =
    value &&
    /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(value);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const data = await uploadFile(file);
      onChange(data.url);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to upload file");
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleRemove = () => {
    onChange("");
    if (inputRef.current) inputRef.current.value = "";
  };

  if (value) {
    return (
      <div className="relative group rounded-2xl border border-border/80 overflow-hidden shadow-xs bg-neutral-900">
        {isImage ? (
          <div className="relative w-full h-48 overflow-hidden">
            <img
              src={value}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover blur-md scale-110 opacity-40 pointer-events-none"
            />
            <img
              src={value}
              alt="Uploaded media"
              onError={(e) => {
                e.currentTarget.src = "/images/hero-bg.jpg";
              }}
              className="relative z-0 w-full h-full object-cover object-center"
            />
          </div>
        ) : (
          <div className="w-full h-48 flex items-center justify-center bg-neutral-100">
            <FileIcon className="size-10 text-neutral-400" />
          </div>
        )}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center z-10">
          <Button
            variant="destructive"
            size="sm"
            className="rounded-full shadow-lg gap-1.5"
            onClick={handleRemove}
            type="button"
          >
            <XIcon className="size-3.5" />
            Remove File
          </Button>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => inputRef.current?.click()}
      disabled={isUploading}
      className={cn(
        "flex flex-col items-center justify-center w-full h-44 rounded-2xl border-2 border-dashed border-border/80 bg-neutral-50/50",
        "text-neutral-500 hover:border-gold hover:text-gold hover:bg-gold/5 transition-all duration-300 group",
        "disabled:opacity-50 disabled:cursor-not-allowed"
      )}
    >
      {isUploading ? (
        <div className="flex flex-col items-center gap-2">
          <Spinner className="size-7 text-gold" />
          <span className="text-xs font-semibold text-neutral-600">Uploading asset...</span>
        </div>
      ) : (
        <>
          <div className="w-12 h-12 rounded-xl bg-white border border-border/80 flex items-center justify-center mb-2.5 shadow-xs transition-transform group-hover:scale-110">
            <UploadIcon className="size-5 text-neutral-600 group-hover:text-gold transition-colors" />
          </div>
          <span className="text-xs font-bold text-neutral-800 tracking-tight">Click to upload file</span>
          <span className="text-[11px] text-neutral-400 mt-0.5">Supports PNG, JPG, WEBP, PDF</span>
        </>
      )}
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />
    </button>
  );
}

interface MediaGalleryUploaderProps {
  value?: string[];
  onChange: (urls: string[]) => void;
  accept?: string;
}

export function MediaGalleryUploader({
  value = [],
  onChange,
  accept = "image/*",
}: MediaGalleryUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    try {
      const uploadedUrls: string[] = [];
      for (const file of Array.from(files)) {
        const data = await uploadFile(file);
        uploadedUrls.push(data.url);
      }
      onChange([...value, ...uploadedUrls]);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to upload file");
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleRemove = (index: number) => {
    const updated = value.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      {value.length > 0 && (
        <div className="grid grid-cols-3 gap-2.5">
          {value.map((url, index) => (
            <div
              key={`${url}-${index}`}
              className="relative group rounded-xl border border-border/80 overflow-hidden bg-neutral-900 h-28"
            >
              <img
                src={url}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover blur-sm scale-110 opacity-40 pointer-events-none"
              />
              <img
                src={url}
                alt={`Gallery ${index + 1}`}
                onError={(e) => {
                  e.currentTarget.src = "/images/hero-bg.jpg";
                }}
                className="relative z-0 w-full h-full object-cover object-center"
              />
              <Button
                variant="destructive"
                size="icon-sm"
                className="absolute top-1 right-1 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={() => handleRemove(index)}
                type="button"
              >
                <XIcon className="size-3" />
              </Button>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={isUploading}
        className={cn(
          "flex flex-col items-center justify-center w-full h-24 rounded-md border-2 border-dashed",
          "text-muted-foreground hover:border-primary hover:text-primary transition-colors",
          "disabled:opacity-50 disabled:cursor-not-allowed"
        )}
      >
        {isUploading ? (
          <Spinner className="size-5" />
        ) : (
          <>
            <ImageIcon className="size-6 mb-1" />
            <span className="text-xs font-medium">Add images</span>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple
          onChange={handleFileChange}
          className="hidden"
        />
      </button>
    </div>
  );
}
