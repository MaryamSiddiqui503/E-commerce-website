import { SlArrowRight } from "react-icons/sl";
import NextLink from "next/link";
import { HiOutlineTrophy } from "react-icons/hi2";
import { BsPatchCheck } from "react-icons/bs";
export default function CheckOut() {
  return (
    <main>
      <div className="w-full h-[316px] relative">
        <div className="w-[107px] h-[133px] absolute mt-[90px]">
          <div className="w-[77px] h-[77px] absolute ml-[660px] mt-[26px] text-xs">
            <img src="Meubel House_Logos-05.png" />
          </div>
          <div className="absolute w-[107px] h-[72px] mt-[60px] ml-[610px]">
            <h1 className="text-4xl font-bold">Checkout</h1>
          </div>
        </div>
        <div className="absolute w-[115px] h-[24px] ml-[630px] mt-[190px] p-[7px]">
          <NextLink href="/">
            <p className="absolute  font-bold text-xs">Home</p>
          </NextLink>
          <SlArrowRight className="absolute ml-[46px] mt-[4px] text-xs " />
          <p className="absolute ml-[67px] text-xs">Checkout</p>
        </div>
        <img src="Rectangle 1.jpg" />
      </div>
      <div className="w-full h-[1829px] justify-between items-center flex">
        <div className="w-[1242px] h-[1714px] flex absolute ml-[100px]">
          <div className="w-[608px] h-full grid-cols-1 justify-between items-center">
            <h1 className="w-[245px] h-[54px] font-bold text-4xl">
              Billing details
            </h1>
            <form className="py-4 mt-4 flex flex-col gap-5 ml-[50px]">
              <div className="flex flex-row justify-between items-start">
                <div>
                  <label htmlFor="name">First name</label>
                  <input
                    className="w-[211px] h-[75px] text-xs border-[2px] rounded-[7px]"
                    type="text"
                    id="name"
                    placeholder=""
                  />
                </div>
                <div>
                  <label htmlFor="name">Last name</label>
                  <input
                    className="w-[211px] h-[75px] text-xs border-[2px] rounded-[7px]"
                    type="text"
                    id="name"
                    placeholder=""
                  />
                </div>
              </div>

              <div>
                <label htmlFor="name">Company Name (Optional)</label>
                <input
                  className="w-[453px] h-[75px] text-xs border-[2px] rounded-[7px]"
                  type="text"
                  name=""
                  id="name"
                  placeholder=""
                />
              </div>
              <div>
                <label htmlFor="name">Country / Region</label>
                <input
                  className="w-[453px] h-[75px] text-xs border-[2px] rounded-[7px]"
                  type="text"
                  name=""
                  id="name"
                  placeholder=""
                />
              </div>
              <div>
                <label htmlFor="name">Street address</label>
                <input
                  className="w-[453px] h-[75px] text-xs border-[2px] rounded-[7px]"
                  type="text"
                  name=""
                  id="name"
                  placeholder=""
                />
              </div>
              <div>
                <label htmlFor="name">Town / City</label>
                <input
                  className="w-[453px] h-[75px] text-xs border-[2px] rounded-[7px]"
                  type="text"
                  name=""
                  id="name"
                  placeholder=""
                />
              </div>
              <div>
                <label htmlFor="name">Province</label>
                <input
                  className="w-[453px] h-[75px] text-xs border-[2px] rounded-[7px]"
                  type="text"
                  name=""
                  id="name"
                  placeholder=""
                />
              </div>
              <div>
                <label htmlFor="name">ZIP code</label>
                <input
                  className="w-[453px] h-[75px] text-xs border-[2px] rounded-[7px]"
                  type="password"
                  name=""
                  id="#242424"
                  placeholder=""
                />
              </div>
              <div>
                <label htmlFor="name">Phone</label>
                <input
                  className="w-[453px] h-[75px] text-xs border-[2px] rounded-[7px]"
                  type="number"
                  name=""
                  id="number"
                  placeholder=""
                />
              </div>
              <div>
                <label htmlFor="name">Email address</label>
                <input
                  className="w-[453px] h-[75px] text-xs border-[2px] rounded-[7px]"
                  type="email"
                  name=""
                  id="email"
                  placeholder=""
                />
              </div>
              <div>
                <textarea
                  className="w-[453px] h-[75px] text-xs border-[2px] rounded-[7px]"
                  id="subject"
                  placeholder="Additional information"
                ></textarea>
              </div>
            </form>
          </div>
          <div className="w-[608px] h-[789px]">
            <div className="w-[533px] h-[616px] flex absolute mt-[30px] ml-[40px]">
              <div className="absolute w-full h-full ">
                <h1 className="w-[94px] h-[36px] text-xl text-[black] font-bold">
                  Product
                </h1>
                <ul className="list-none space-y-[15px] text-xs">
                  <li className="text-[#9F9F9F] flex space-x-7">
                    Asgaard sofa{" "}
                    <div className="absolute ml-[90px] mt-[4px]">
                      <img src="X.png" />
                    </div>
                    <p>1</p>
                  </li>
                  <li>Subtotal</li>
                  <li>Total</li>
                </ul>
              </div>
              <div className="absolute ml-[400px] w-full h-full ">
                <h1 className="w-[94px] h-[36px] text-xl text-[black] font-bold">
                  Subtotal
                </h1>
                <ul className="list-none space-y-[10px]  ">
                  <li>Rs. 250,000.00</li>
                  <li>Rs. 250,000.00</li>
                  <li className="text-xl text-[#B88E2F]">Rs. 250,000.00</li>
                </ul>
              </div>
              <div className="border-[1px] w-[527px] h-[0px] absolute mt-[170px]"></div>
              <div className="grid w-full h-full absolute mt-[200px] ">
                <div className="flex w-full h-[46px]">
                  <div className="rounded-full w-[14px] h-[14px] bg-[black] font-bold absolute mt-[5px]"></div>
                  <h1 className="text-xl w-[260px] h-[24px] absolute ml-[20px]">
                    Direct Bank Transfer
                  </h1>
                </div>

                <p className="text-[#9F9F9F] absolute mt-[30px] text-xs w-[402px]">
                  Make your payment directly into our bank account. Please use
                  your Order ID as the payment reference. Your order will not be
                  shipped until the funds have cleared in our account.
                </p>
                <div className="flex w-full h-[46px] absolute mt-[100px]">
                  <div className="rounded-full w-[14px] h-[14px] border-[#9F9F9F] border-[1px] absolute"></div>
                  <h1 className="text-xs w-[260px] h-[24px] absolute text-[#9F9F9F] ml-[30px]">
                    Direct Bank Transfer
                  </h1>
                </div>
                <div className="flex w-full h-[46px] absolute mt-[130px] ">
                  <div className="rounded-full w-[14px] h-[14px] border-[#9F9F9F] border-[1px] absolute"></div>
                  <h1 className="text-xs w-[260px] h-[24px] absolute text-[#9F9F9F] ml-[30px]">
                    Cash On Delivery
                  </h1>
                </div>
                <p className="text-[#9F9F9F] absolute mt-[170px] text-xs w-[402px]">
                  Your personal data will be used to support your experience
                  throughout this website, to manage access to your account, and
                  for other purposes described in our{" "}
                  <b className="text-black">privacy policy</b>.
                </p>
              </div>
              <button className="w-[225px] h-[59px] rounded-[15px] box-border border-[1px] border-[black] absolute mt-[470px] ml-[80px]">
                <h1>Place order</h1>
              </button>
            </div>
            
          </div>
          
        </div>
        
        <div className="w-full h-[270px] bg-[#FAF3EA] justify-center items-center absloute mt-[1600px] ">
          <div className="w-[1334px] h-[70px] absolute justify-between items-center ">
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
      </div>

    </main>
  );
}
