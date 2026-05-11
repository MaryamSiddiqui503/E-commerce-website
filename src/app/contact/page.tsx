import { SlArrowRight } from "react-icons/sl";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { IoTime } from "react-icons/io5";
import { HiOutlineTrophy } from "react-icons/hi2";
import { BsPatchCheck } from "react-icons/bs";
import NextLink from "next/link";
export default function Contact() {
  return (
    <main>
      <div className="w-full h-[316px] relative">
        <div className="w-[107px] h-[133px] absolute mt-[90px]">
          <div className="w-[77px] h-[77px] absolute ml-[660px] mt-[26px] text-xs">
            <img src="Meubel House_Logos-05.png" />
          </div>
          <div className="absolute w-[107px] h-[72px] mt-[60px] ml-[620px]">
            <h1 className="text-4xl font-bold">Contact</h1>
          </div>
        </div>
        <div className="absolute w-[115px] h-[24px] ml-[630px] mt-[190px] p-[7px]">
          <NextLink href="/">
            <p className="absolute  font-bold text-xs">Home</p>
          </NextLink>
          <SlArrowRight className="absolute ml-[46px] mt-[4px] text-xs " />
          <p className="absolute ml-[67px] text-xs">Contact</p>
        </div>
        <img src="Rectangle 1.jpg" />
      </div>
      <div className="w-full h-[900px] flex justify-center items-start]">
        <div className="w-[375px] h-[54px] absolute mt-[70px] ml-[200px]">
          <h1 className="text-xl font-semibold">Get In Touch With Us</h1>
        </div>
        <div className="w-[464px] h-[48px] absolute mt-[110px] text-center">
          <p className="text-xs text-[#9F9F9F]">
            For More Information About Our Product & Services. Please Feel Free
            To Drop Us An Email. Our Staff Always Be There To Help You Out. Do
            Not Hesitate!
          </p>
        </div>
        <div className="w-[1058px] h-[923px] flex justify-between items-center">
          <div className="w-[393px] h-[537px] flex justify-between items-start mt-[80px] absolute ">
            <div className="w-[99px] h-[36px] absolute mt-[40px] ml-[70px] ">
              <h1 className="font-bold text-xl">Address</h1>
            </div>
            <FaLocationDot className="absolute text-xl mt-[40px] ml-[30px]" />
            <div className="w-[162px] h-[72px] text-left absolute mt-[70px] ml-[70px]">
              <p className="text-xs">
                236 5th SE Avenue, New York NY10000, United States
              </p>
            </div>
            <div className="w-[99px] h-[36px] absolute mt-[220px] ml-[70px] ">
              <h1 className="font-bold text-xl">Phone</h1>
            </div>
            <FaPhoneAlt className="absolute text-xl mt-[220px] ml-[30px]" />
            <div className="w-[162px] h-[72px] text-left absolute mt-[250px] ml-[70px]">
              <p className="text-xs">
                Mobile: +(84) 546-6789 Hotline: +(84) 456-6789
              </p>
            </div>
            <div className="w-[166px] h-[36px] absolute mt-[370px] ml-[70px] ">
              <h1 className="font-bold text-xl">Working Time</h1>
            </div>
            <IoTime className="absolute text-xl mt-[370px] ml-[30px]" />
            <div className="w-[212px] h-[96px] text-left absolute mt-[400px] ml-[70px]">
              <p className="text-xs">
                Monday-Friday: 9:00 - 22:00 Saturday-Sunday: 9:00 - 21:00
              </p>
            </div>
          </div>
        </div>
        <div className="absolute w-[615px] h-[923px] flex justify-between items-center mt-[150px] ml-[420px]">
          <div className="w-[531px] h-[741px] flex justify-between items-start">
            <form className="py-4 mt-4 flex flex-col gap-5 ml-[50px]">
              <div>
                <label htmlFor="name">Your name</label>
                <input
                  className=" text-xs border-[2px] rounded-[7px]"
                  type="text"
                  id="name"
                  placeholder="ABC"
                />
              </div>

              <div>
                <label htmlFor="email">Email address</label>
                <input
                  className="text-xs border-[2px] rounded-[7px]"
                  type="text"
                  name=""
                  id="email"
                  placeholder="Abc@def.com"
                />
              </div>

              <div>
                <label htmlFor="subject">Subject</label>
                <textarea
                  className="text-xs border-[2px] rounded-[7px]"
                  id="subject"
                  placeholder="This is an optional"
                ></textarea>
              </div>
              <div>
                <label htmlFor="message">Message</label>
                <textarea
                  className="h-32 w-[528px] text-xs border-[2px] rounded-[7px]"
                  id="message"
                  placeholder="Hi! i’d like to ask about"
                ></textarea>
              </div>

              <button
                className="bg-[#B88E2F] p-3 text-white text-xs w-[237px] h-[55px] mt-[25px]"
                type="submit"
              >
                Submit
              </button>
            </form>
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
