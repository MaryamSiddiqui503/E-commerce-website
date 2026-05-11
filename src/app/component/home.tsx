import { LuSquareArrowRight } from "react-icons/lu";
import { CiCircleChevRight } from "react-icons/ci";
import { FaRegDotCircle } from "react-icons/fa";
export default function Hero() {
    return (
      <main className="w-full justify-between items-center relative">
        <div className="w-full h-[700px] flex justify-between items-center">
            <div className="absolute w-full h-[716px]">
            <img src="/banner.jpg" alt="banner" />
            </div>
             <div className="bg-[#FFF3E3] w-[543px] h-[343px] absolute mb-[210px] ml-[610px] rounded-md ">
              <div className="justify-between items-center absolute w-[543px] h-[343px] mt-[50px] ml-[40px]">
              <p className="text-[#333333] text-xs absolute">New Arrival</p>
            <h1 className="font-bold text-4xl text-[#B88E2F] absolute mt-[20px]">Discover Our 
                <br />
                New Collection</h1>
            <p className="text-xs text-black absolute mt-[120px]">Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br /> Ut
             elit tellus, luctus nec ullamcorper mattis.</p>
             <div className="w-[222px] h-[74px] absolute mt-[200px]">
             <button className=" w-[222px] h-[74px] box-border border-2 border-none bg-[#B88E2F] text-white text-xs">Buy Now</button>
             </div>
              </div>
             </div>
        </div>
        <div className="grid justify-center items-center relative bg-white w-[1183px] h-[685px]">
        <div className="grid justify-center items-center absolute mb-[600px] ml-[580px]">
          <h1 className="font-bold text-black text-xl">Browse The Range</h1>
        </div>
          <div className="grid justify-center items-center absolute mb-[550px] ml-[500px]">
          <p className="text-xs text-black justify-center items-center ">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
          <div className="w-[381px] h-[480px] grid justify-center items-center absolute mt-[200px] ml-[70px]">
            <img src="dining.jpg" alt="dining" />
            <div className="flex justify-center items-center"> 
              <h1>Dining</h1>
            </div>
          </div>
          <div className="w-[381px] h-[480px] grid justify-center items-center absolute mt-[200px]  ml-[490px]">
            <img src="living.jpg" alt="living" /> 
            <div className="flex justify-center items-center">  
              <h1>Living</h1>
            </div>
          </div>
          <div className="w-[381px] h-[480px] grid justify-center items-center absolute mt-[200px] ml-[910px] ">
            <img src="bedroom.jpg" alt="bedroom" />
            <div className="flex justify-center items-center"> 
              <h1>Bedroom</h1>
            </div>
          </div>
        </div>
        <div className="relative w-[1236px] h-[1084px] m-[70px] ">
          <div className="grid justify-center items-center bg-white">
            <h1 className="font-bold text-black text-xl">Our Products</h1>
          </div>
          <div className=" flex w-[1236px] h-[446px] absolute mt-[60px] justify-between items-center">
            <div className="w-[285px] h-[446px] absolute">
            <div className="w-[48px] h-[48px] rounded-full bg-[#E97171] absolute flex justify-center items-center text-white ml-[200px] mt-[20px]">
                <h1>-30%</h1>
              </div>
              <img src="images.jpg"/>
              <div className="w-[285px] h-[145px] p-[9px] bg-[#F4F5F7] ">
              <div className="w-[249px] h-[99px]">
                <h1 className="font-black text-xl m-2 text-[#3A3A3A]">Syltherine</h1>
                <p className="text-xs m-2 text-[#898989]">Stylish cafe chair</p>
                <div className="flex">
                <p className="text-xl m-2 mt-[4px] text-[#3A3A3A] font-bold">Rp 7.000.000</p>
                <p className="text-xs m-2 text-[#898989]">Rp 14.000.000</p>
                </div>
              </div>
            </div>
            </div>
            <div className="w-[285px] h-[446px] absolute ml-[320px]">
              <img src="Featured products.png"/>
            </div>
            <div className="absolute w-[285px] h-[446px] ml-[635px]">
            <div className="w-[48px] h-[48px] rounded-full bg-[#E97171] absolute flex justify-center items-center text-white ml-[200px] mt-[20px]">
                <h1>-50%</h1>
              </div>
              <img src="images (1).jpg"/>
              <div className="w-[285px] h-[145px] p-[9px] bg-[#F4F5F7] ">
              <div className="w-[254px] h-[99px]">
                <h1 className="font-black text-xl m-2 text-[#3A3A3A]">Lolito</h1>
                <p className="text-xs m-2 text-[#898989]">Luxury big sofa</p>
                <div className="flex">
                <p className="text-xl m-2 mt-[4px] text-[#3A3A3A] font-bold">Rp 7.000.000</p>
                <p className="text-xs m-2 text-[#898989]">Rp 14.000.000</p>
                </div>
              </div>
            </div>
            </div>
            <div className="absolute w-[285px] h-[446px] ml-[950px]">
            <div className="w-[48px] h-[48px] rounded-full bg-[#2EC1AC] absolute flex justify-center items-center text-white ml-[200px] mt-[20px]">
                <h1>New</h1>
              </div>
            <img src="images (2).jpg"/>
            <div className="w-[285px] h-[145px] p-[9px] bg-[#F4F5F7] ">
              <div className="w-[224px] h-[99px]">
                <h1 className="font-black text-xl m-2 text-[#3A3A3A]">Respira</h1>
                <p className="text-xs m-2 text-[#898989]">Outdoor bar table and stool</p>
                <p className="text-xl m-2 mt-[4px] font-bold text-[#3A3A3A]">Rp 500.000</p>
              </div>
            </div>
            </div>
            </div>
           
          <div className=" flex w-[1236px] h-[446px] absolute mt-[530px] justify-between items-center">
          <div className="w-[285px] h-[446px] absolute">
              <img src="image 5.jpg"/>
              <div className="w-[285px] h-[145px] p-[9px] bg-[#F4F5F7] ">
              <div className="w-[249px] h-[99px]">
                <h1 className="font-black text-[#3A3A3A] text-xl m-2">Grifo</h1>
                <p className="text-xs m-2 text-[#898989]">Night lamp</p>
                <div>
                <p className="text-xl m-2 mt-[4px] text-[#3A3A3A] font-bold">Rp 1.500.000</p>
                
                </div>
              </div>
            </div>
            </div>
            <div className="w-[285px] h-[446px] absolute p-[2px] ml-[320px]">
            <div className="w-[48px] h-[48px] rounded-full bg-[#2EC1AC] absolute flex justify-center items-center text-white ml-[200px] mt-[20px]">
                <h1>New</h1>
              </div>
              <img src="images (3).jpg"/>
              <div className="w-[285px] h-[145px] p-[9px] bg-[#F4F5F7] ">
              <div className="w-[249px] h-[99px]">
                <h1 className="font-black text-[#3A3A3A] text-xl m-2">Muggo</h1>
                <p className="text-xs m-2 text-[#898989]">Small mug</p>
                <div>
                <p className="text-xl m-2 text-[#3A3A3A] mt-[4px] font-bold">Rp 150.000</p>
                </div>
              </div>
            </div>
            </div>
           
           
            <div className="w-[285px] h-[446px] absolute p-[2px] ml-[640px]">
            <div className="w-[48px] h-[48px] rounded-full bg-[#E97171] absolute flex justify-center items-center text-white ml-[200px] mt-[20px]">
                <h1>-50%</h1>
              </div>
             
              <img src="img (4).jpg"/>
              <div className="w-[285px] h-[145px] p-[9px] bg-[#F4F5F7] ">
              <div className="w-[249px] h-[99px]">
                <h1 className="font-black text-xl text-[#3A3A3A] m-2">Pingky</h1>
                <p className="text-xs m-2 text-[#898989]">Cute bed set</p>
                <div className="flex">
                <p className="text-xl m-2 mt-[4px] text-[#3A3A3A] font-bold">Rp 7.000.000</p>
                <p className="text-xs m-2 text-[#898989]">Rp 14.000.000</p>
                </div>
              </div>
            </div>
            </div>
            <div className="w-[285px] h-[446px] absolute p-[2px] ml-[950px]">
            <div className="w-[48px] h-[48px] rounded-full bg-[#2EC1AC] absolute flex justify-center items-center text-white ml-[200px] mt-[20px]">
                <h1>New</h1>
              </div>
              <img src="img (5).jpg"/>
              <div className="w-[285px] h-[145px] p-[9px] bg-[#F4F5F7] ">
              <div className="w-[249px] h-[99px]">
                <h1 className="font-black text-xl text-[#3A3A3A] m-2">Potty</h1>
                <p className="text-xs m-2 text-[#898989]">Minimalist flower pot</p>
                <div>
                <p className="text-xl m-2 mt-[4px] text-[#3A3A3A] font-bold">Rp 500.000</p>
                </div>
              </div>
            </div>
            </div>
            </div>
          <div className="absolute mt-[1000px] ml-[480px] flex justify-center items-center">
          <button className="text-[#B88E2F] w-[245px] h-[48px] text-xs box-border border-2 border-[#B88E2F] justify-center items-center">Show More</button>
          </div>
        </div>
        <div className="w-[1760px] h-[670px] bg-[#FCF8F3] p-6 relative justify-between items-center box-border border-2 border-[#616161]">
        <div className="w-[1196px] h-[582px] absolute flex ml-[550px] mt-[20px] ">
          <div className="w-[120px] h-[27] absolute mt-[500px] ml-[450px] ">
          <FaRegDotCircle  className=" text-[#B88E2F] bg-[#D8D8D8]"/>
            <div className="rounded-full w-[11px] h-[11px] bg-[#D8D8D8] absolute ml-[36px] "></div>
            <div className="rounded-full w-[11px] h-[11px] bg-[#D8D8D8] absolute ml-[56px]"></div>
            <div className="rounded-full w-[11px] h-[11px] bg-[#D8D8D8] absolute ml-[76px]"></div>
          </div>
            <div className="w-[404px] h-[582px] flex p-[30px] ">
              <img src="/img(6).jpg"  />
              <div className="w-[217px] h-[130px] bg-[#FFFFFF] absolute flex ml-[20px] mt-[355px] pt-[20px] ">
                <div className="w-[142px] h-[24px] box-border p-[30px]">
                  <div className="flex justify-between items-center w-[142px] h-[24px]">
                  <div className="text-xs text-[#616161] w-[16px] h-[24px]">01</div>
                  <div className="border-[1px] border-[#616161] h-0 w-[27px]"></div>
                  <div className="w-[83px] h-[24px]"><p className="text-xs text-[#616161]">Bed Room</p></div>
                  </div>
                  <div className="w-[168px] h-[134px] p-[20]">
                  <h1 className="text-xl text-bold ">Inner Peace</h1>
                </div>
                </div>
              </div>
              <div className=" absolute ml-[236px] mt-[459px]">
              <LuSquareArrowRight className="w-[24px] h-[24px] bg-[#B88E2F] text-white border-[#B88E2F]" />
              </div>
            </div>
          </div>
          <div className="w-[372px] h-[486px] absolute p-[30px] ml-[915px] mt-[50px]">
          <div><CiCircleChevRight className="w-[48px] h-[48px] absolute m-[295px] text-[#D8D8D8] rounded-full bg-white"/></div>
                  <img src="img(7).jpg"/>
                </div>
                
                <div className="w-[372px] h-[486px] absolute p-[30px] ml-[1255px] mt-[50px]">
                  <img src="img(8).jpg"/>
                </div>
          <div className="m-6 w-[422px] h-[96px] flex ">
            <h1 className="font-black text-black text-xl  ">50+ Beautiful rooms <br />
            inspiration</h1>
          </div>
          <div className="m-6 w-[368px] h-[48px] text-xs">
            <p>Our designer already made a lot of beautiful prototipe of rooms that inspire you</p>
          </div>
          <button className="m-6 w-[176px] h-[46px] bg-[#B88E2F] text-white p-4 text-xs">Explore More</button>
        </div>
        <div className="w-[1799px] h-[780px] relative justify-between items-center p-4">
          <div className="w-[356px] h-[86px] justify-center items-center absolute ml-[460px] ">
            <div className="grid justify-center items-center bg-white">
              <h1 className=" text-black text-xs">Share your setup with</h1>
            </div>
            <div className="grid justify-center items-center bg-white">
              <h1 className=" font-black text-black text-xl">#FuniroFurniture</h1>
           </div>
          </div>
         
          <div className="flex justify-between items-center mt-[100px] relative ">
          <div className="w-[274px] h-[382px] absolute mt-[260px]  ">
            <img src="img(9).jpg"/>
          </div>
          <div className="w-[451px] h-[312px] absolute mt-[322px] ml-[90px]">
            <img src="img(10).jpg" />
          </div>
          <div className="w-[295px] h-[392px] absolute ml-[515px] mt-[540px] p-[40px]">
            <img src="img(11).jpg" />
          </div>
          <div className="w-[290px] h-[348px] absolute ml-[780px] mt-[380px]">
            <img src="img(12).jpg" />
          </div>
          <div className="w-[425px] h-[433px] absolute ml-[989px] mt-[180px] p-[90px]">
            <img src="img(13).jpg" />
          </div>
          <div className="w-[381px] h-[323px] absolute mt-[979px]">
            <img src="img(14).jpg" />
          </div>
          <div className="w-[344px] h-[242px] absolute mt-[890px] ml-[200px]">
            <img src="img(15).jpg" />
          </div>
          <div className="w-[178px] h-[242px] absolute mt-[989px] ml-[780px]">
            <img src="img(16).jpg" />
          </div>
          <div className="w-[258px] h-[196px] absolute mt-[943px] ml-[970px]">
            <img src="img(17).jpg" />
          </div>
          </div>
        </div>
        
      </main>
    
    );
  }