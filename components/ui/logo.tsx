import Image from "next/image"
import Link from "next/link"

interface LogoProps {
  className?: string
  showText?: boolean
  size?: "sm" | "md" | "lg"
  href?: string
}

export function Logo({ className = "", showText = true, size = "md", href }: LogoProps) {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-12 h-12"
  }

  const textSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl"
  }

  const LogoContent = () => (
    <div className={`flex items-center space-x-2 ${className}`}>
      <Image
        src="/logo.svg"
        alt="Rafiq Logo"
        width={size === "sm" ? 24 : size === "md" ? 32 : 48}
        height={size === "sm" ? 24 : size === "md" ? 32 : 48}
        className={sizeClasses[size]}
      />
             {showText && (
         <span className={`font-bold ${textSizes[size]} ${className.includes('text-white') ? 'text-white' : 'text-gray-900'}`}>
           Rafiq
         </span>
       )}
    </div>
  )

  if (href) {
    return (
      <Link href={href}>
        <LogoContent />
      </Link>
    )
  }

  return <LogoContent />
}
