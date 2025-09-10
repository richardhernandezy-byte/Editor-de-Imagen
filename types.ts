
export interface ImageData {
  file: File;
  base64: string;
}

export interface GenerativePart {
    inlineData: {
        mimeType: string;
        data: string;
    };
}
