import { SlArrowRight } from "react-icons/sl";
import { FaUser } from "react-icons/fa";
import { FaCalendar } from "react-icons/fa";
import { FaTag } from "react-icons/fa6";
import { HiOutlineTrophy } from "react-icons/hi2";
import { BsPatchCheck } from "react-icons/bs";
import { CiSearch } from "react-icons/ci";
import NextLink from "next/link";

const Categories=["Crafts", "Design", "Handmade", "Interior", "Wood"]
const num=["2", "8", "7", "1", "6"]
export default function Blog() {
  return (
    <main>
      <div className="w-full h-[316px] relative">
                    <div className="w-[107px] h-[133px] absolute mt-[90px]">
                      <div className="w-[77px] h-[77px] absolute ml-[660px] mt-[26px] text-xs">
                        <img src="Meubel House_Logos-05.png" />
                      </div>
                      <div className="absolute w-[107px] h-[72px] mt-[60px] ml-[640px]">
                        <h1 className="text-4xl font-bold">Blog</h1>
                      </div>
                    </div>
                    <div className="absolute w-[115px] h-[24px] ml-[630px] mt-[190px] p-[7px]">
                      <NextLink href="/">
                        <p className="absolute  font-bold text-xs">Home</p>
                      </NextLink>
                      <SlArrowRight className="absolute ml-[46px] mt-[4px] text-xs " />
                      <p className="absolute ml-[67px]  text-xs">Blog</p>
                    </div>
                    <img src="Rectangle 1.jpg" />
            </div>
      <div className="w-full h-[2710px] ml-[30px]">
      <div className="w-[393px] h-[537px] absolute ml-[900px] justify-center items-center">
        <div className="flex justify-start items-center absolute ">
        <input type="text" className="border-[1px] w-[311px] h-[58px] rounded-md absolute mt-[100px] ml-[40px]" />
        <CiSearch className="w-[19px] h-[19px] absolute text-xl ml-[320px] text-black mt-[100px]" />
        </div>
        <div className="w-[251px] h-[253px] absolute mt-[130px] ml-[70px]">
            <h1 className="mb-[30px]">Categories</h1>
            <ul className="list-none space-y-7 text-xs absolute text-[#9F9F9F]">
            {Categories.map((Categories, index) => (
                 <li key={index}>
                    {Categories}
                 </li>
                ))}
            </ul>
            <ul className="list-none space-y-7 text-xs ml-[240px] absolute text-[#9F9F9F]">
            {num.map((num, index) => (
                 <li key={index}>
                    {num}
                 </li>
                ))}
            </ul>
        </div>
      </div>
      <div className="w-[393px] h-[650px] absolute ml-[900px] mt-[600px]">
        <div className="w-[252px] h-[618] justify-between items-center absolute ml-[55px]">
          <h1 className="absolute ">Recent Posts</h1>
          <div className="w-[211px] h-[80] flex absolute mt-[50px]">
            <div className="w-[80px] h-[80px] absolute rounded-md"><img src="Rectangle 69.jpg"  /></div>
            <div className="absolute w-[119px] h-[65px] ml-[90px] mt-[15px]">
              <h2 className="text-xs">Going all-in with millennial design</h2>
              <p className="text-xs text-[#9F9F9F]">03 Aug 2022</p>
            </div>
          </div>
          <div className="w-[211px] h-[80] flex absolute mt-[170px]">
            <div className="w-[80px] h-[80px] absolute rounded-md"><img src="Rectangle 69 (1).jpg"  /></div>
            <div className="absolute w-[119px] h-[65px] ml-[90px] mt-[15px]">
              <h2 className="text-xs">Exploring new ways of decorating</h2> 
              <p className="text-xs text-[#9F9F9F]">03 Aug 2022</p>
            </div>
          </div>
          <div className="w-[211px] h-[80] flex absolute mt-[290px]">
            <div className="w-[80px] h-[80px] absolute rounded-md"><img src="Rectangle 69 (2).jpg"  /></div>
            <div className="absolute w-[119px] h-[65px] ml-[90px] mt-[15px]">
              <h2 className="text-xs">Handmade pieces that took time to make</h2>
              <p className="text-xs text-[#9F9F9F]">03 Aug 2022</p>
            </div>
          </div>
          <div className="w-[211px] h-[80] flex absolute mt-[420px]">
            <div className="w-[80px] h-[80px] absolute rounded-md"><img src="Rectangle 69 (3).jpg"  /></div>
            <div className="absolute w-[119px] h-[65px] ml-[90px] mt-[15px]">
              <h2 className="text-xs">Modern home in Milan</h2>
              <p className="text-xs text-[#9F9F9F]">03 Aug 2022</p>
            </div>
          </div>
          <div className="w-[211px] h-[80] flex absolute mt-[568px]">
            <div className="w-[80px] h-[80px] absolute rounded-md"><img src="Rectangle 69 (4).jpg"  /></div>
            <div className="absolute w-[119px] h-[65px] ml-[90px] mt-[15px]">
              <h2 className="text-xs">Colorful office redesign</h2>
              <p className="text-xs text-[#9F9F9F]">03 Aug 2022</p>
            </div>
          </div>
        </div>
      </div>
        <div className="w-[820px] h-[2490px] absolute">
          <div className="w-full h-[794px] flex">
            <div className="w-[817px] h-[500px] rounded-md">
              <img src="Rectangle 68.jpg" />
            </div>
            <div className="w-[394px] h-[24px] absolute mt-[520px] flex">
              <div className="w-[80px] h-full">
                <FaUser className="absolute text-xs text-[#9F9F9F]" />
                <p className="text-[#9F9F9F] text-xs  ml-[15px]">Admin</p>
              </div>
              <div className="w-[80px] h-full">
                <FaCalendar className="absolute text-xs text-[#9F9F9F] " />
                <p className="text-[#9F9F9F] text-xs absolute ml-[20px]">
                  14 Oct 2022
                </p>
              </div>
              <div className="w-[80px] h-full">
                <FaTag className="absolute text-xs text-[#9F9F9F] ml-[40px] " />
                <p className="text-[#9F9F9F] text-xs absolute ml-[60px]">
                  Wood
                </p>
              </div>
            </div>
            <div className="w-[517px] h-[45px] absolute mt-[550px]">
              <h1 className="text-xl">Going all-in with millennial design</h1>
            </div>
            <div className="absolute text-xs text-[#9F9F9F] mt-[600px]">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Mus
                mauris vitae ultricies leo integer malesuada nunc. In nulla
                posuere sollicitudin aliquam ultrices. Morbi blandit cursus
                risus at ultrices mi tempus imperdiet. Libero enim sed faucibus
                turpis in. Cursus mattis molestie a iaculis at erat. Nibh cras
                pulvinar mattis nunc sed blandit libero.Pellentesque elit
                ullamcorper dignissim cras tincidunt. Pharetra et ultrices neque
                ornare aenean euismod elementum.
              </p>
            </div>
            <button className="text-xs absolute mt-[770px]">Read more</button>
            <div className="border-[1px] border-[#000000] w-[77px] h-0 absolute mt-[790px]"></div>
          </div>
          <div className="w-full h-[794px] absolute mt-[30px] flex">
            <div className="w-[817px] h-[500px] rounded-md">
              <img src="Rectangle 68 (1).jpg" />
            </div>
            <div className="w-[394px] h-[24px] absolute mt-[520px] flex">
              <div className="w-[80px] h-full">
                <FaUser className="absolute text-xs text-[#9F9F9F]" />
                <p className="text-[#9F9F9F] text-xs  ml-[15px]">Admin</p>
              </div>
              <div className="w-[80px] h-full">
                <FaCalendar className="absolute text-xs text-[#9F9F9F] " />
                <p className="text-[#9F9F9F] text-xs absolute ml-[20px]">
                  14 Oct 2022
                </p>
              </div>
              <div className="w-[80px] h-full">
                <FaTag className="absolute text-xs text-[#9F9F9F] ml-[40px] " />
                <p className="text-[#9F9F9F] text-xs absolute ml-[60px]">
                  Handmade
                </p>
              </div>
            </div>
            <div className="w-[517px] h-[45px] absolute mt-[550px]">
              <h1 className="text-xl">Exploring new ways of decorating</h1>
            </div>
            <div className="absolute text-xs text-[#9F9F9F] mt-[600px]">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Mus
                mauris vitae ultricies leo integer malesuada nunc. In nulla
                posuere sollicitudin aliquam ultrices. Morbi blandit cursus
                risus at ultrices mi tempus imperdiet. Libero enim sed faucibus
                turpis in. Cursus mattis molestie a iaculis at erat. Nibh cras
                pulvinar mattis nunc sed blandit libero.Pellentesque elit
                ullamcorper dignissim cras tincidunt. Pharetra et ultrices neque
                ornare aenean euismod elementum.
              </p>
            </div>
            <button className="text-xs absolute mt-[770px]">Read more</button>
            <div className="border-[1px] border-[#000000] w-[77px] h-0 absolute mt-[790px]"></div>
          </div>
          <div className="w-full h-[794px] absolute mt-[860px] flex">
            <div className="w-[817px] h-[500px] rounded-md">
              <img src="Rectangle 68 (2).jpg" />
            </div>
            <div className="w-[394px] h-[24px] absolute mt-[520px] flex">
              <div className="w-[80px] h-full">
                <FaUser className="absolute text-xs text-[#9F9F9F]" />
                <p className="text-[#9F9F9F] text-xs  ml-[15px]">Admin</p>
              </div>
              <div className="w-[80px] h-full">
                <FaCalendar className="absolute text-xs text-[#9F9F9F] " />
                <p className="text-[#9F9F9F] text-xs absolute ml-[20px]">
                  14 Oct 2022
                </p>
              </div>
              <div className="w-[80px] h-full">
                <FaTag className="absolute text-xs text-[#9F9F9F] ml-[40px] " />
                <p className="text-[#9F9F9F] text-xs absolute ml-[60px]">
                  Wood
                </p>
              </div>
            </div>
            <div className="w-[517px] h-[45px] absolute mt-[550px]">
              <h1 className="text-xl">
                Handmade pieces that took time to make
              </h1>
            </div>
            <div className="absolute text-xs text-[#9F9F9F] mt-[600px]">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Mus
                mauris vitae ultricies leo integer malesuada nunc. In nulla
                posuere sollicitudin aliquam ultrices. Morbi blandit cursus
                risus at ultrices mi tempus imperdiet. Libero enim sed faucibus
                turpis in. Cursus mattis molestie a iaculis at erat. Nibh cras
                pulvinar mattis nunc sed blandit libero.Pellentesque elit
                ullamcorper dignissim cras tincidunt. Pharetra et ultrices neque
                ornare aenean euismod elementum.
              </p>
            </div>
            <button className="text-xs absolute mt-[770px]">Read more</button>
            <div className="border-[1px] border-[#000000] w-[77px] h-0 absolute mt-[790px]"></div>

            <div className="w-[392px] h-[90px] justify-between items-center absolute ml-[470px] m-[3px] mt-[880px]">
              <div className="absolute box-border rounded-md bg-[#B88E2F] w-[60px] h-[60px] text-[#FFFFFF] ">
                <div className="absolute m-[20px]">1</div>
              </div>
              <div className="absolute box-border rounded-md bg-[#F9F1E7] w-[60px] h-[60px] text-[#000000] ml-[90px]">
                <div className="absolute m-[20px]">2</div>
              </div>
              <div className="absolute box-border rounded-md bg-[#F9F1E7] w-[60px] h-[60px] text-[#000000] ml-[181px]">
                <div className="absolute m-[20px]">3</div>
              </div>
              <div className="absolute box-border rounded-md bg-[#F9F1E7] w-[98px] h-[60px] text-[#000000] ml-[270px]">
                <div className="absolute m-[22px]">Next</div>
              </div>
            </div>
          </div>
        </div>
      </div>
   
    
      <div className="w-full h-[270px] bg-[#FAF3EA] justify-center items-center relative">
        <div className="w-[1334px] h-[70px] absolute justify-between items-center">
          <div className="w-[267px] h-[70px] absolute mt-[120px] ml-[120px]">
            <h1>High Quality</h1>
            <p className="text-[#898989]">crafted from top materials</p>
          </div>
          <div>
            <HiOutlineTrophy className="w-[60px] h-[60px] absolute mt-[110px] ml-[40px] text-[#242424]" />
          </div>

          <div className="w-[267px] h-[70px] absolute mt-[120px] ml-[500px]">
            <h1>Warranty Protection</h1>
            <p className="text-[#898989]">Over 2 years</p>
          </div>
          <div>
            <BsPatchCheck className="w-[60px] h-[60px] ml-[420px] mt-[110px] absolute text-[#242424]" />
          </div>

          <div className="w-[267px] h-[70px] absolute mt-[120px] ml-[800px]">
            <h1>Free Shipping</h1>
            <p className="text-[#898989]">Order over 150 $</p>
          </div>
          <div className="absolute w-[60px] h-[60px] mt-[110px] ml-[730px]">
            <img src="Vector.png" />
          </div>

          <div className="w-[267px] h-[70px] absolute ml-[1100px] mt-[120px] ">
            <h1>24 / 7 Support</h1>
            <p className="text-[#898989]">Dedicated support</p>
          </div>
          <div className="absolute w-[60px] h-[60px] mt-[110px] ml-[1030px] bg-[#FAF3EA]">
            <img src="customer-support.png" />
          </div>
        </div>
      </div>
      
    </main>
  );
}
