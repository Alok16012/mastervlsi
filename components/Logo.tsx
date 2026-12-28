import Image from "next/image";

// The client's logo file (images/logo.png), used exactly as supplied: no crop, recolour or stretch.
export default function Logo({ className = "", height = 44 }: { className?: string; height?: number }) {
  return (
    <Image
      src="/media/logo.png"
      alt="MasterVLSI, Leader In Semiconductor Industry"
      width={955}
      height={228}
      priority
      className={`w-auto ${className}`}
      style={{ height }}
    />
  );
}
