import { SlArrowRight } from "react-icons/sl";
import { FaStar } from "react-icons/fa";
import { FaStarHalf } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { AiFillTwitterCircle } from "react-icons/ai";
import NextLink from "next/link";
export default function SingleProduct() {
  return (
    <main>
      <div className="w-full h-[100px] bg-[#F9F1E7] flex justify-between items-centerrelative mt-[13px]">
        <div className="absolute mt-[46px] ml-[60px]">
        <NextLink href="/">
          <p className="text-xs text-[#9F9F9F] absolute ">Home</p>
          </NextLink>
          <SlArrowRight className="absolute text-xs ml-[44px]" />
          <NextLink href="/shop">
          <p className="text-xs text-[#9F9F9F] absolute ml-[70px]">Shop</p>
          </NextLink>
          <SlArrowRight className="absolute text-xs ml-[110px]" />
        </div>
        <div>
          <div className="border-[1px] w-0 h-[37px] absolute border-black ml-[200px] mt-[32px] "></div>
          <p className="absolute text-xs ml-[230px] mt-[45px]">Asgaard sofa</p>
        </div>
      </div>
      <div className="w-full h-[820px]">
        <div className="w-[1240px] h-[730px] flex justify-between items-start">
          <div className="w-[553px] h-[500px]">
            <div className="w-[76px] h-[416px] absolute mt-[25px]">
              <div className="w-[76px] h-[80px] border-[2px] absolute rounded-[7px] bg-[#F9F1E7] ">
                <img src="Group 94 (1).png" className="bg-[#F9F1E7]" />
              </div>
              <div className="w-[76px] h-[80px] border-[2px] rounded-[7px] absolute mt-[110px] bg-[#F9F1E7]">
                <img src="Mask group.png" />
              </div>
              <div className="w-[76px] h-[80px] border-[2px] rounded-[7px] absolute mt-[230px] bg-[#F9F1E7]">
                <img src="Mask group (1).png" />
              </div>
              <div className="w-[76px] h-[80px] border-[2px] rounded-[7px] absolute mt-[340px] bg-[#F9F1E7]">
                <img src="Mask group (2).png" />
              </div>
              <div className="w-[423px] h-[500px] bg-[#F9F1E7] absolute ml-[100px]">
                <div className="w-[400px] h-[300px] absolute mt-[40px] bg-[#F9F1E7] ml-[9px]">
                  <img src="Asgaard sofa 3.png" />
                </div>
              </div>
              <div className="w-[606px] h-[730px] absolute ml-[630px] justify-between items-center">
                <h1 className="font-semibold text-4xl absolute mt-[4px]">
                  Asgaard sofa
                </h1>
                <p className="text-xl text-[#9F9F9F] absolute mt-[50px]">
                  Rs. 250,000.00
                </p>
                <div className="w-[124px] h-[20] absolute flex mt-[90px]">
                  <FaStar className="absolute w-[20px] h-[20px] text-xs text-[#FFC700]" />
                  <FaStar className="absolute w-[20px] h-[20px] text-xs ml-[24px] text-[#FFC700]" />
                  <FaStar className="absolute w-[20px] h-[20px] text-xs ml-[48px] text-[#FFC700]" />
                  <FaStar className="absolute w-[20px] h-[20px] text-xs ml-[72px] text-[#FFC700]" />
                  <FaStarHalf className="absolute w-[20px] h-[20px] text-xs ml-[95px] text-[#FFC700]" />
                </div>
                <div className="absolute border-[1px] border-black w-[0px] h-[30px] mt-[85px] ml-[120px]"></div>
              </div>
              <div className="w-[125px] h-[20px] absolute ml-[770px] mt-[93px]">
                <p className="text-[#9F9F9F] text-xs">5 Customer Review</p>
              </div>
              <div className="w-[424px] h-[80px] absolute text-xs ml-[630px] mt-[140px]">
                <p>
                  Setting the bar as one of the loudest speakers in its class,
                  the Kilburn is a compact, stout-hearted hero with a
                  well-balanced audio which boasts a clear midrange and extended
                  highs for a sound.
                </p>
              </div>
              <div className="absolute w-[123px] h-[63px] ml-[630px] mt-[220px]">
                <h1 className="text-xl text-[#9F9F9F]">Size</h1>
                <div className="absolute w-[50px] h-[50px] bg-[#B88E2F] box-border rounded-[5px] mt-[20px] flex justify-center items-center">
                    <p className="text-xl text-[#FFFFFF]">L</p>
                </div>
                <div className="absolute w-[50px] h-[50px] bg-[#F9F1E7] box-border rounded-[5px] mt-[20px] ml-[80px] flex justify-center items-center">
                    <p className="text-xl text-[#000]">XL</p>
                </div>
                <div className="absolute w-[50px] h-[50px] bg-[#F9F1E7] box-border rounded-[5px] mt-[20px] ml-[160px] flex justify-center items-center">
                    <p className="text-xl text-[#000]">XS</p>
                </div>
                
              </div>
              <div className="absolute w-[123px] h-[63px] ml-[630px] mt-[360px]">
                <h1 className="text-xl text-[#9F9F9F]">Color</h1>
                <div className="absolute w-[50px] h-[50px] bg-[#B88E2F] box-border rounded-full mt-[20px] flex justify-center items-center">
                    <p className="text-xl"></p>
                </div>
                <div className="absolute w-[50px] h-[50px] bg-[#000] box-border rounded-full mt-[20px] ml-[80px] flex justify-center items-center">
                    <p className="text-xl"></p>
                </div>
                <div className="absolute w-[50px] h-[50px] bg-[#816DFA] box-border rounded-full mt-[20px] ml-[160px] flex justify-center items-center">
                    <p className="text-xl"></p>
                </div>
              </div>
              <div className="w-[123px] h-[64px] flex justify-between items-center absolute ml-[630px] box-border rounded-[6px] mt-[500px] border-[1px] border-black">
                <p className="text-xl absolute ml-[14px]">-</p><p className="text-xl absolute ml-[50px]">1</p><p className="text-xl absolute ml-[90px]">+</p>
              </div>
              <div className="w-[215px] h-[64px] flex justify-center items-center absolute ml-[780px] box-border rounded-[6px] mt-[500px] border-[1px] border-black">
                <p>Add To Cart</p>
              </div>
              <div className="w-[210px] h-[64px] flex justify-between items-center absolute ml-[1020px] box-border rounded-[6px] mt-[500px] border-[1px] border-black">
                <p className="absolute text-xl ml-[10px]">+</p><p className="absolute text-xl ml-[54px]">Compare</p>
              </div>
              <div className="border-[1px] border-black w-[605px] h-[0px] absolute ml-[630px] mt-[600px]"></div>
            </div>
            <div className="w-[30px] h-[24px] absolute ml-[630px] mt-[630px] flex justify-between items-center">
              <p className="text-xs text-[#9F9F9F] absolute">SKU</p><p className="text-xs text-[#9F9F9F] absolute ml-[60px]">:</p><p className="text-xs text-[#9F9F9F] absolute ml-[66px]">SS001</p>
            </div>
            <div className="w-[75px] h-[24px] absolute ml-[630px] mt-[652px] flex justify-between items-center">
              <p className="text-xs text-[#9F9F9F]">Category</p><p className="text-xs text-[#9F9F9F] absolute ml-[60px]">:</p><p className="text-xs text-[#9F9F9F] absolute ml-[66px]">Sofas</p>
            </div>
            <div className="w-[220px] h-[24px] absolute ml-[630px] mt-[680px] flex justify-between items-center">
              <p className="text-xs text-[#9F9F9F]">Tags</p><p className="text-xs text-[#9F9F9F] absolute ml-[60px]">:</p><p className="text-xs text-[#9F9F9F] absolute ml-[66px]">Sofa, Chair, Home, Shop</p>
            </div>
            <div className="w-[220px] h-[24px] absolute ml-[630px] mt-[710px] flex justify-between items-center">
              <p className="text-xs text-[#9F9F9F] ">Share</p><p className="text-xs text-[#9F9F9F] absolute ml-[60px]">:</p>
              <FaFacebook className="h-[20px] w-[20px] text-xs" />
              <FaLinkedin  className="h-[20px] w-[20px] text-xs" />
              <AiFillTwitterCircle  className="h-[20px] w-[20px] text-xs"  />
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-[670px]">
        <div className="w-[349px] h-[36px] justify-between items-center flex absolute ml-[430px]">
          <h1 className="text-xl text-[bold] ">Description</h1><h3 className="text-xs text-[#9F9F9F]">Additional Information</h3><h3 className="text-xs text-[#9F9F9F]">Reviews [5]</h3>
        </div>
        <div className="w-[800px] absolute mt-[80px] justify-center items-center ml-[200px] text-[#9F9F9F] text-xs">
          <div className="w-[800px] h-[48px]">
            <p>Embodying the raw, wayward spirit of rock ‘n’ roll, the Kilburn portable active stereo speaker takes the unmistakable look and sound of Marshall, unplugs the chords, and takes the show on the road.</p>
          </div>
          <div className="w-[800px] h-[96px]  absolute mt-[5px]">
            <p>Weighing in under 7 pounds, the Kilburn is a lightweight piece of vintage styled engineering. Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound that is both articulate and pronounced. The analogue knobs allow you to fine tune the controls to your personal preferences while the guitar-influenced leather strap enables easy and stylish travel.</p>
          </div>
        </div>
        <div className="w-[1200px] h-[348px] absolute flex justify-between items-center mt-[220px]">
          <div className="w-[505px] h-[348px] absolute bg-[#F9F1E7] ml-[70px]">
            <img src="image.png" />
          </div>
          <div className="w-[505px] h-[348px] absolute bg-[#F9F1E7] ml-[660px]">
            <img src="Group 106.png" />
          </div>
        </div>
      </div>
      <div className="w-full h-[777px] border-2 border-black">
      <div className="grid justify-center items-center absolute mt-[40px] ml-[560px]">
            <h1 className="font-bold text-black text-xl">Related Products</h1>
          </div>
          <div className="w-full h-[777px">
          <div className="w-[1236px] h-[446px] flex absolute mt-[100px] p-[40px]">
            <div className="w-[285px] h-[446px] absolute p-[2px]">
            <div className="w-[48px] h-[48px] rounded-full bg-[#E97171] absolute flex justify-center items-center text-white ml-[200px] mt-[20px]">
                <h1>-30%</h1>
              </div>
              <img src="images.jpg"/>
              <div className="w-[285px] h-[145px] p-[9px] bg-[#F4F5F7] ">
              <div className="w-[249px] h-[99px]">
                <h1 className="font-black text-xl m-2">Syltherine</h1>
                <p className="text-xs m-2 text-[#898989]">Stylish cafe chair</p>
                <div>
                <p className="text-xl m-2 mt-[4px] font-bold">Rp 2.500.000</p>
                <p className="text-xl text-[#B0B0B0] ">Rp 14.000.000</p>
                </div>
              </div>
            </div>
            </div>
            <div className="w-[285px] h-[446px] absolute ml-[320px]">
              <img src="images.png"/>
              <div className="w-[285px] h-[145px] p-[9px] bg-[#F4F5F7] ">
              <div className="w-[254px] h-[99px]">
                <h1 className="font-black text-xl m-2 text-[#3A3A3A]">Leviosa</h1>
                <p className="text-xs m-2 text-[#898989]">Stylish cafe chair</p>
                <div className="flex">
                <p className="text-xl m-2 mt-[4px] text-[#3A3A3A] font-bold">Rp 2.500.000</p>
                </div>
              </div>
            </div>
            </div>
            <div className="absolute w-[285px] h-[446px] ml-[635px]">
            <div className="w-[48px] h-[48px] rounded-full bg-[#E97171] absolute flex justify-center items-center text-white ml-[200px] mt-[20px]">
                <h1>-50%</h1>
              </div>
              <img src="images (1).jpg"/>
              <div className="w-[285px] h-[145px] p-[9px] bg-[#F4F5F7] ">
              <div className="w-[254px] h-[99px]">
                <h1 className="font-black text-xl m-2">Lolito</h1>
                <p className="text-xs m-2 text-[#898989]">Luxury big sofa</p>
                <p className="text-xl m-2 mt-[4px] font-bold">Rp 7.000.000</p>
                <p className="text-xl text-[#B0B0B0] ">Rp 14.000.000</p>
              </div>
            </div>
            </div>
            <div className="absolute w-[285px] h-[446px]  ml-[950px]">
            <div className="w-[48px] h-[48px] rounded-full bg-[#2EC1AC] absolute flex justify-center items-center text-white ml-[200px] mt-[20px]">
                <h1>New</h1>
              </div>
            <img src="images (2).jpg"/>
            <div className="w-[285px] h-[145px] p-[9px] bg-[#F4F5F7] ">
              <div className="w-[224px] h-[99px]">
                <h1 className="font-black text-xl m-2">Respira</h1>
                <p className="text-xs m-2 text-[#898989]">Outdoor bar table and stool</p>
                <p className="text-xl m-2 mt-[4px] font-bold">Rp 500.000</p>
              </div>
            </div>
            </div>
            </div>
          </div> 
          <div className=" flex justify-center items-center absolute mt-[640px] ml-[550px]">
          <button className="text-[#B88E2F] w-[245px] h-[48px] text-xs box-border border-2 border-[#B88E2F] justify-center items-center">Show More</button>
          </div>
      </div>
    </main>
  );
}
