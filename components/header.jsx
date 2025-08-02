'use client'
import { SignedIn, SignedOut, SignInButton, UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const Header = () => {
    return (
        <header className='container mx-auto'>
            <nav className='py-6 px-4 flex justify-between items-center'>
                <Link href={"/"}>
                    <Image
                        priority={true}
                        src={"/logo.png"}
                        alt='MindLog Logo'
                        width={200}
                        height={60}
                        className='h-16 w-auto object-contain'
                    ></Image>
                </Link>
                <div className='flex items-center gap-4'>
                    <SignedOut>
                        <SignInButton />
                    </SignedOut>
                    <SignedIn>
                        <UserButton />
                    </SignedIn>
                </div>
            </nav>
        </header>
    )
}

export default Header