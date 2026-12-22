import Image from "next/image";

export default function Logo({
  className = "",
  onDark = false,
  height = 44,
}: {
  className?: string;
  onDark?: boolean;
  height?: number;
}) {
  return (
    <Image
      src={onDark ? "/media/logo-white.png" : "/media/logo.png"}
      alt="MasterVLSI — Leader in the Semiconductor Industry"
      width={640}
      height={144}
      priority
      className={`w-auto ${className}`}
      style={{ height }}
    />
  );
}
