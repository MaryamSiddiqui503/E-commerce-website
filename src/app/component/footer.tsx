import Link from "next/link";
const links = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];
const helps = ["Payment Options", "Returns", "Privacy Policies"];
export default function Footer() {
  return (
    <footer className="w-full h-[550px] bg-[#FFFFFF] box-border border-2">
      <div className="w-[1240px] h-[419px] flex justify-between items-center m-[60px]">
        <div className="w-[85px] h-[36px] mb-[389px]">
          {" "}
          <h2 className="font-black text-black">Funiro.</h2>
        </div>
        <div className="absolute w-[285px] h-[72px] ml-[70px]">
          <p className=" text-[#9F9F9F] text-xs">
            400 University Drive Suite 200 Coral <br /> Gables,
            <br />
            FL 33134 USA
          </p>
        </div>
        <div className="border-[1px] border-[#D9D9D9] h-0 w-[1100px] absolute mt-[260px]"></div>
        <div className="absolute ">
          <p className="text-black font-bold text-xs mt-[330px]">
            2023 furino. All rights reverved
          </p>
        </div>
        <div className=" grid grid-cols-1 absolute ml-[500px] mb-[128px]">
          <p className=" text-xs text-[#9F9F9F] mb-[80px]">Links </p>
          <ul className="list-none space-y-[40px] text-xs text-black ">
            {links.map((link) => (
              <li key={link.name}>
                <Link href={link.href}>{link.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="absolute mb-[128px] ml-[700px]">
          <p className=" text-xs text-[#9F9F9F] mb-[80px]">Help</p>
          <ul className="list-none space-y-[40px] text-xs mb-[56px]">
            {helps.map((link) => (
              <li key={link}>
                <a href="/">{link}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="absolute ml-[820px] mb-[390px] space-y-[78px] flex justify-between items-center">
          <p className="text-xs text-[#9F9F9F]">Newsletter</p>
          <div className="absolute flex justify-between items-center pt-[110px]">
            <input
              className="underline"
              placeholder="Enter Your Email Address"
              type="text"
            />
            <button className="underline">SUBSCRIBE</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
