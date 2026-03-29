import Link from "next/link";
import Image from "next/image";
import Head from "next/head";
import logo from "../../public/genius8.jpeg";

export default function Header() {
  return (
    <>
      <Head>
        <title> GENIUS 8 </title>
        <link rel="shortcut icon" href="/logo_only.ico" />
      </Head>

      <nav className="w-full h-17.5 lg:h-24 flex bg-[#fefefe] lg:px-32 md:px-10 md:py-5 py-1 items-center justify-between">
        <div className="mr-32">
          <Link href="/" className="flex items-center cursor-pointer w-full">
            <div>
              <Image
                src={logo}
                alt="logo"
                className="lg:w-25 lg:h-25 h-15 w-15 "
              />
            </div>
            <div className="text-center">
              <h1 className="lg:text-2xl md:text-xl text-base font-bold text-[#006837]">
                GENIUS8
              </h1>
            </div>
          </Link>
        </div>
        <div className="hidden lg:block">
          <ul className="flex items-center justify-between">
            <li>
              <Link
                href="/"
                className="text-lg font-bold py-2 pl-3 pr-4 cursor-pointer hover:text-[#625004]"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/form-kunjungan-guru"
                className="text-lg font-bold py-2 pl-3 pr-4 cursor-pointer hover:text-[#625004]"
              >
                Form Kunjungan Guru
              </Link>
            </li>
            <li>
              <Link
                href="/form-kunjungan-siswa"
                className="text-lg font-bold py-2 pl-3 pr-4 cursor-pointer hover:text-[#625004]"
              >
                Form Kunjungan Siswa
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}
