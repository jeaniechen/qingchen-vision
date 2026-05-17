import { useRef, useCallback, useEffect } from 'react';

interface ImageUploaderProps {
  onImage: (file: File) => void;
}

export default function ImageUploader({ onImage }: ImageUploaderProps) {
  const onImageRef = useRef(onImage);
  onImageRef.current = onImage;

  // Paste support — ref pattern avoids re-registering listener
  useEffect(() => {
    const handler = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          onImageRef.current(item.getAsFile()!);
          break;
        }
      }
    };
    document.addEventListener('paste', handler);
    return () => document.removeEventListener('paste', handler);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) onImage(file);
  }, [onImage]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div
      className="h-full flex items-center justify-center p-6"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <div className="border-2 border-dashed border-[var(--qc-border)] rounded-xl p-8 hover:border-[var(--qc-accent-bg)] transition-colors w-full max-w-sm">
        <div className="text-3xl mb-3 text-center text-[var(--qc-text-dim)]">+</div>
        <p className="text-sm text-[var(--qc-text-primary)] mb-2 text-center hidden md:block">拖放图片到此处</p>
        <p className="text-xs text-[var(--qc-text-muted)] mb-4 text-center">选择一张图片开始取色</p>
        <label className="block text-center px-4 py-3 bg-[var(--qc-accent)] hover:bg-[var(--qc-accent-hover)] text-white rounded-lg text-sm cursor-pointer transition-colors active:scale-95">
          选择图片
          <input
            type="file"
            accept="image/*"
            onChange={(e) => e.target.files?.[0] && onImage(e.target.files[0])}
            className="hidden"
          />
        </label>
        <p className="text-xs text-[var(--qc-text-dim)] mt-3 text-center hidden md:block">也支持 Ctrl+V 粘贴图片</p>
      </div>
    </div>
  );
}
