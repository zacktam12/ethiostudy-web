import Image from "next/image";

export default function Logo({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <Image
        src="/logo.png"
        alt="EthioStudy Logo"
        width={36}
        height={36}
        className="object-contain w-9 h-9 rounded-full"
      />
      <span className="text-2xl font-bold tracking-tight text-foreground">Ethio<span className="text-primary">Study</span></span>
    </div>
  )
}
