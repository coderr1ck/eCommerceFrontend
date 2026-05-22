import { ImageOff } from 'lucide-react';

function FallbackImage({ className = "w-full h-full absolute inset-0 bg-surface-hover flex flex-col items-center justify-center text-muted rounded-lg" }) {
  return (
    <div className={className}>
      <ImageOff size={48} strokeWidth={1.5} />
      <span className="text-sm font-medium mt-2">No Image</span>
    </div>
  );
}

export default FallbackImage;
