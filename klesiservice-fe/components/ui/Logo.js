'use client';

import Image from 'next/image';

export default function Logo({ className = "w-8 h-8", size = 32 }) {
  return (
    <div className={`relative ${className} overflow-hidden rounded-xl`}>
      <Image
        src="/klesilogo.png"
        alt="Klesi Logo"
        width={size}
        height={size}
        className="object-cover"
        priority
      />
    </div>
  );
}
