import NextLink from "next/link";
import { SlArrowRight } from "react-icons/sl";
import { AiFillDelete } from "react-icons/ai";
import { HiOutlineTrophy } from "react-icons/hi2";
import { BsPatchCheck } from "react-icons/bs";

const cart = ["Product", "Price", "Quantity", "Subtotal"];
const details = [
  "Asgaard sofa",
  "Rs. 250,000.00",
  <div className="w-[32px] h-[32px] rounded-[7px] border-2 flex justify-center items-center">
    <h1>1</h1>
  </div>,
  "Rs. 250,000.00",
];

export default function Cart() {
  return (
    <main>
      <div className="w-full h-[316px] relative">
        <div className="w-[107px] h-[133px] absolute mt-[90px]">
          <div className="w-[77px] h-[77px] absolute ml-[660px] mt-[26px] text-xs">
            <img src="Meubel House_Logos-05.png" />
          </div>
          <div className="absolute w-[107px] h-[72px] mt-[60px] ml-[640px]">
            <h1 className="text-4xl font-bold">Cart</h1>
          </div>
        </div>
        <div className="absolute w-[115px] h-[24px] ml-[630px] mt-[190px] p-[7px]">
          <NextLink href="/">
            <p className="absolute  font-bold text-xs">Home</p>
          </NextLink>
          <SlArrowRight className="absolute ml-[46px] mt-[4px] text-xs " />
          <p className="absolute ml-[67px]  text-xs">Cart</p>
        </div>
        <img src="Rectangle 1.jpg" />
      </div>
      <div className="w-full h-[525px] justify-between items-center">
        <div className="w-[1230px] h-[390px] flex">
          <div className="w-[817px] h-[215px]">
            <div className="w-[817px] h-[55px] bg-[#F9F1E7] absolute mt-[50px] ml-[50px] ">
              <ul className="list-none flex space-x-[110px] px-[120px] text-xs font-bold p-6">
                {cart.map((cart, index) => (
                  <li key={index}>{cart}</li>
                ))}
              </ul>
            </div>
            <div className="w-[108px] h-[105px] bg-[#F9F1E7] rounded-2xl absolute mt-[160px] ml-[50px]">
              <img src="Mask group (4).png" />
            </div>
            <div className="w-[573px] h-[25px] absolute ml-[200px] mt-[200px]">
              <ul className="flex space-x-[40px] text-[#9F9F9F]">
                {details.map((details, index) => (
                  <li key={index}>{details}</li>
                ))}
              </ul>
            </div>
            <AiFillDelete className="w-[28px] h-[28px] text-[#B88E2F] absolute ml-[800px] mt-[200px]" />
          </div>

          <div className="w-[393px] h-[390px] bg-[#F9F1E7] absolute mt-[50px] ml-[905px]">
            <div className="absolute w-[179px] h-[48px] font-bold text-3xl mt-[30px] ml-[100px]">
              <h1>Cart Totals</h1>
            </div>
            <div className="flex justify-between items-center absolute mt-[140px] ml-[70px] w-full">
              <ul className="space-y-6">
                <li>Subtotal</li>
                <li>Total</li>
              </ul>
              <ul className="space-y-6 absolute ml-[100px]">
                <li className="text-[#9F9F9F] text-xs">Rs. 250,000.00</li>
                <li className="text-[#B88E2F] text-xl">Rs. 250,000.00</li>
              </ul>
            </div>
            <button className="w-[225px] h-[59px] rounded-[15px] box-border border-2 border-[black] absolute mt-[270px] ml-[80px]">
              <h1>Check Out</h1>
            </button>
          </div>
        </div>
      </div>
      <div className="w-full h-[270px] bg-[#FAF3EA] justify-center items-center relative">
        <div className="w-[1234px] h-[70px] absolute justify-between items-center">
          <div className="w-[267px] h-[70px] text-[#242424] absolute mt-[120px] ml-[120px]">
            <h1>High Quality</h1>
            <p className="text-[#898989]">crafted from top materials</p>
          </div>
          <div>
            <HiOutlineTrophy className="w-[60px] h-[60px] absolute mt-[110px] ml-[40px] text-[#242424]" />
          </div>

          <div className="w-[267px] h-[70px] text-[#242424] absolute mt-[120px] ml-[450px]">
            <h1>Warranty Protection</h1>
            <p className="text-[#898989]">Over 2 years</p>
          </div>
          <div>
            <BsPatchCheck className="w-[60px] h-[60px] ml-[370px] mt-[110px] absolute text-[#242424]" />
          </div>

          <div className="w-[267px] h-[70px] text-[#242424] absolute mt-[120px] ml-[780px]">
            <h1>Free Shipping</h1>
            <p className="text-[#898989]">Order over 150 $</p>
          </div>
          <div className="absolute w-[60px] h-[60px] mt-[110px] ml-[700px]">
            <img src="Vector.png" />
          </div>

          <div className="w-[267px] h-[70px] text-[#242424] absolute ml-[1080px] mt-[120px] ">
            <h1>24 / 7 Support</h1>
            <p className="text-[#898989]">Dedicated support</p>
          </div>
          <div className="absolute w-[60px] h-[60px] mt-[110px] ml-[980px] bg-[#FAF3EA]">
            <img src="customer-support.png" />
          </div>
        </div>
      </div>
    </main>
  );
}
