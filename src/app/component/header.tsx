import { TbUserExclamation } from "react-icons/tb";
import { CiSearch } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { IoCartOutline } from "react-icons/io5";
import Link from "next/link";
import NextLink from "next/link";

const links = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];
export default function Header() {
  return (
    <header className="flex justify-between items-center w-full h-[100px] bg-[#FFFFFF] relative">
      <div className="flex justify-between items-center w-full h-[41px] text-xs sm:text-xl">
        {/* logo */}
        <div className="flex relative space-x-2 ml-4 p-2">
          <img src="Meubel House_Logos-05.png" alt="logo" />
          <h1 className="font-bold w-[130px] h-[41px] text-xl sm:text-3xl">
            Furniro
          </h1>
        </div>
        {/* links */}
        <div className="justify-center items-center hidden sm:block ">
          <ul className="list-none flex space-x-10 text-xs">
            {links.map((link) => (
              <li key={link.name}>
                <Link href={link.href}>{link.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex space-x-10 items-center ">
          <NextLink href="/contact">
            <TbUserExclamation className="text-xl" />
          </NextLink>
          <NextLink href="/">
            <CiSearch className="text-xl" />
          </NextLink>
          <NextLink href="/">
            <CiHeart className="text-xl" />
          </NextLink>
          <NextLink href="/cart">
            <IoCartOutline className="text-xl" />
          </NextLink>
        </div>
      </div>
    </header>
  );
}
