import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import { ClerkProvider } from "@clerk/nextjs";

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "MindLog",
  description: "A Journal App"
};

export default function RootLayout({ children }) {
  return (
    <ClerkProvider>

      <html lang="en">
        <body
          className={`${inter.className}`}
        >
          <div className="bg-[url('/bg.jpg')] opacity-50 fixed -z-10 inset-0"></div>
          <Header></Header>
          <main className="min-h-screen">
            {children}
          </main>
          <footer className="bg-blue-300/10  py-12" >
            <div>
              <p className="mx-auto px-4 text-center text-gray-900">Write your mind, shape your story</p>
            </div>
          </footer>
        </body>
      </html>
    </ClerkProvider>
  );
}
