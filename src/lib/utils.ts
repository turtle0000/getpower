import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getGoogleDrivePreviewUrl(url: string): string {
  if (!url) return "";
  
  if (url.includes("drive.google.com")) {
    let fileId = "";
    
    // Pattern 1: /file/d/[FILE_ID]/view
    if (url.includes("/file/d/")) {
      const parts = url.split("/file/d/");
      if (parts.length > 1) {
        fileId = parts[1].split("/")[0].split("?")[0];
      }
    } 
    // Pattern 2: ?id=[FILE_ID]
    else if (url.includes("id=")) {
      try {
        const urlObj = new URL(url);
        fileId = urlObj.searchParams.get("id") || "";
      } catch {
        const match = url.match(/[?&]id=([^&]+)/);
        if (match) fileId = match[1];
      }
    }
    
    if (fileId) {
      return `https://lh3.googleusercontent.com/d/${fileId}`;
    }
  }
  
  return url;
}
