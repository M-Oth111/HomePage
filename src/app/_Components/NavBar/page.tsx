"use client"
import Link from 'next/link'
import React from 'react'
import Image from "next/image";

export default function NavBar() {
  return (
<>
<nav className="bg-[#1A0B2E] w-full">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        
        <Image src="/Logo.png" alt="logo" width={60} height={60} />

        <ul className="text-white flex gap-8 text-lg">
          <li className="hover:text-purple-300 transition">
            <Link href="#">Home</Link>
          </li>
          <li className="hover:text-purple-300 transition">
            <Link href="#">About</Link>
          </li>
          <li className="hover:text-purple-300 transition">
            <Link href="#">Lab</Link>
          </li>
        </ul>

      </div>
    </nav>

</>  )
}

