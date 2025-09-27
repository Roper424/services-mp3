import { ImageResponse } from "next/og";

// Generate PNG favicons from the existing vector design
// Next.js will automatically link these icons in <head>
export const runtime = "edge";
export const contentType = "image/png";

// Generate multiple standard favicon sizes
export function generateImageMetadata() {
  const sizes = [16, 32, 48, 64, 128, 192, 256, 384, 512];
  return sizes.map((size) => ({
    id: String(size),
    size: { width: size, height: size },
    contentType,
  }));
}

function SvgIcon({ size = 512 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 1024 1024"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1024" y2="1024" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <rect x="32" y="32" width="960" height="960" rx="192" fill="url(#g)" />
      <g>
        <path
          d="M320 300c0-40 32-72 72-72h240c40 0 72 32 72 72v424c0 40-32 72-72 72H392c-40 0-72-32-72-72V300z"
          fill="#ffffff"
          fillOpacity="0.95"
        />
        <path
          d="M320 300c0-40 32-72 72-72h240c40 0 72 32 72 72v424c0 40-32 72-72 72H392c-40 0-72-32-72-72V300z"
          fill="none"
          stroke="#ffffff"
          strokeWidth="16"
        />
        <circle cx="512" cy="220" r="60" fill="#ffffff" fillOpacity="0.95" />
        <circle cx="512" cy="220" r="60" fill="none" stroke="#ffffff" strokeWidth="16" />
        <rect x="480" y="280" width="64" height="120" fill="#ffffff" fillOpacity="0.95" />
        <path
          d="M420 600c0-30 24-54 54-54h100c30 0 54 24 54 54v80c0 30-24 54-54 54H474c-30 0-54-24-54-54v-80z"
          fill="#ffffff"
          fillOpacity="0.7"
        />
      </g>
    </svg>
  );
}

export default function Icon({ id }: { id?: string }) {
  const size = id ? Number(id) : 512;
  return new ImageResponse(<SvgIcon size={size} />, { width: size, height: size });
}