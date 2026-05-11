import Image from "next/image";
import Hero from "./component/home";
import Shop from "./shop/page";
import Blog from "./blog/page";
import Contact from "./contact/page";
import SingleProduct from "./component/single_product"
import Cart from "./cart/page";
import Landing from "./component/landingPage";
import CheckOut from "./component/checkout";

export default function Home() {
  return (
    <div>
       <Landing />
      <Hero />
      <div>
        <Shop />
      </div>
      <div>
      <SingleProduct />
      </div>
      <div>
      <Cart />
      </div>
      <div>
        <CheckOut />
      </div>
      <div>
        <Contact />
      </div>
      <div>
        <Blog />
      </div>
    </div>
  );
}
