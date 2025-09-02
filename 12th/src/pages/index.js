import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { useRouter } from "next/router";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});





export default function Home() {
  const router = useRouter();
  return (
    <div className="h-screen w-screen flex flex-col font-sans text-black shadow-xl">
      <div className="h-[10%] bg-white w-full flex items-center p-4 shadow-xl">
        <div className="flex">
          <img
            src="/nestlogo.jpeg"
            alt="Centered Image"
            class="mb-4 mx-auto w-20 p-4"
          />
          <p className="text-xl font-bold p-10">index</p>
        </div>

        
      </div>

      <div className="h-[90%] w-full flex">
        <div className="w-[15%] bg-white h-full p-4 shadow-2xl">
          <button
            className="font-medium text-left mb-3 w-full"
            onClick={() => router.back()}
          >
            Back
          </button>

          <a
            href=""
            className="font-medium text-left mb-3 w-full block"
          >
            A
          </a>
          <a
            href=""
            className="font-medium text-left mb-3 w-full block"
          >
            B
          </a>
          <a
            href=""
            className="font-medium text-left w-full block"
          >
            C
          </a>
        </div>

        <div className="w-[85%] h-full bg-gray-50 p-6">
          <p className="text-2xl font-semibold mb-6">Minori 12A</p>

          <a
            href=""
            className="font-medium text-left mb-3 w-full block bg-white p-4 shadow-xl rounded-md"
          >
            Task1
          </a>

          <a
            href=""
            className="font-medium text-left mb-3 w-full block bg-white p-4 shadow-xl rounded-md"
          >
            Task2
          </a>
          <a
            href=""
            className="font-medium text-left mb-3 w-full block bg-white p-4 shadow-xl rounded-md"
          >
            Task3
          </a>
          <a
            href=""
            className="font-medium text-left w-full block bg-white p-4 shadow-xl rounded-md"
          >
            Task4
          </a>
        </div>
      </div>
    </div>
  );
}
