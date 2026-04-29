import Image from "next/image";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  showTextOnMobile?: boolean;
}

export default function Logo({ className = "h-8 w-auto", iconOnly = false, showTextOnMobile = false }: LogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Image
        src="/logo.png"
        alt="EthioStudy Logo"
        width={36}
        height={36}
        className="object-contain w-9 h-9 rounded-full shrink-0"
      />
      {!iconOnly && (
        <span className={`${showTextOnMobile ? "block" : "hidden md:block"} text-2xl font-bold tracking-tight text-foreground whitespace-nowrap`}>
          Ethio<span className="text-primary">Study</span>
        </span>
      )}
    </div>
  )
}
