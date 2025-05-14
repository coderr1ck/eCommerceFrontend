import { useState, useEffect } from "react";

// import { get_data_api } from "../utils/helper";
// import { ACCESS_TOKEN, AUTH_URL } from "../../constants.js";
// import { post_data_api } from "../utils/helper";
import { Link } from "react-router-dom";

const CartPage = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(null);
  const [active, setactive] = useState(false);

  async function updateCart(data) {
    await post_data_api("api/cart/updateItem", data);
    active ? setactive(false) : setactive(true);
  }

  function delItem(playerID) {
    try {
      fetch(AUTH_URL + "api/cart/deleteCartItem", {
        method: "DELETE",
        body: JSON.stringify({
          product_id: playerID,
        }),
        headers: {
          "Content-type": "application/json",
          Authorization: "Bearer " + localStorage.getItem(ACCESS_TOKEN),
        },
      })
        .then((response) => {
          active ? setactive(false) : setactive(true);
          console.log("After changes : " + active);
          response.status === 200
            ? alert("Deleted Successfully")
            : alert("An Eroor Occured");
        })
        .catch((err) => {
          console.log(err);
        });
    } catch (err) {
      console.log(err.message);
      alert("An error Occured");
    }
  }

  const set_total = async () => {
    setTotal(null);
    if (Array.isArray(cart) && cart != null) {
      cart.map((cartItem) => {
        setTotal((total) => total + cartItem?.product_price);
      });
    }
  };

  const get_data = async () => {
    const data = await get_data_api("api/cart/getCart");
    setCart(data);
    console.log("CART ME AA GYA DAtA");
  };

  useEffect(() => {
    console.log("CALLED ONCE to get initial data and updated data");
    get_data();
  }, [active]);

  useEffect(() => {
    set_total();
    console.log("CALLED ON CART Data CHANGE", total, cart);
  }, [cart]);

  return (
    <>
      <section class="flex items-center bg-stone-200 lg:h-auto font-poppins dark:bg-gray-700 ">
        <div class="justify-center flex-1 px-4 py-6 mx-auto max-w-7xl lg:py-4 md:px-6">
          <div class="p-8 bg-gray-50 dark:bg-gray-800">
            <h2 class="mb-8 text-4xl font-bold dark:text-gray-400">
              Cart Details
            </h2>
            <div class="flex flex-wrap -mx-4">
              <div class="w-full px-4 mb-8 md:w-8/12 md:mb-0">
                <div class="flex flex-wrap items-center mb-6 -mx-4 md:mb-8">
                  <div class="w-full md:block hidden px-4 mb-6 md:w-4/6 lg:w-6/12 md:mb-0">
                    <h2 class="font-bold text-gray-500 dark:text-gray-400">
                      Product name
                    </h2>
                  </div>
                  <div class="hidden px-4 lg:block lg:w-2/12">
                    <h2 class="font-bold text-gray-500 dark:text-gray-400">
                      Price
                    </h2>
                  </div>
                  <div class="hidden md:block px-4 md:w-1/6 lg:w-2/12 ">
                    <h2 class="font-bold text-gray-500 dark:text-gray-400">
                      Quantity
                    </h2>
                  </div>
                  <div class="hidden md:block px-4 text-right md:w-1/6 lg:w-2/12 ">
                    <h2 class="font-bold text-gray-500 dark:text-gray-400">
                      {" "}
                      Subtotal
                    </h2>
                  </div>
                </div>
                <div class="py-4 mb-8 border-t border-b border-gray-200 dark:border-gray-700">
                  {Array.isArray(cart) && cart.length > 0 ? (
                    cart.map((cartItem) => {
                      return (
                        <CartItem
                          key={cartItem.id}
                          item={cartItem}
                          deleteMethod={delItem}
                          update={updateCart}
                        />
                      );
                    })
                  ) : (
                    <h1>Loading..</h1>
                  )}
                  {/*cart  item */}
                </div>
                {/* <div class="flex flex-wrap items-center gap-4">
    <span class="text-gray-700 dark:text-gray-400">Apply Coupon</span>
    <input type="text" class="flex-1 px-8 py-4 font-normal placeholder-gray-300 border dark:border-gray-700 dark:placeholder-gray-500 md:flex-none md:mr-6 dark:text-gray-400 dark:bg-gray-800" placeholder="x304k45" required=""/>
    <button class="flex-1 inline-block px-8 py-4 font-bold text-center text-gray-100 bg-blue-500 rounded-md hover:bg-blue-600 md:flex-none">Apply</button>
    </div> */}
              </div>
              <div class="w-full px-4 md:w-4/12">
                <div class="p-6 border border-blue-100 dark:bg-gray-900 dark:border-gray-900 bg-blue-50 md:p-8">
                  <h2 class="mb-8 text-3xl font-bold text-gray-700 dark:text-gray-400">
                    Order Summary
                  </h2>
                  <div class="flex items-center justify-between pb-4 mb-4 border-b border-gray-300 dark:border-gray-700 ">
                    <span class="text-gray-700 dark:text-gray-400">
                      Subtotal
                    </span>
                    <span class="text-xl font-bold text-gray-700 dark:text-gray-400 ">
                      Rs. {total}
                    </span>
                  </div>
                  <div class="flex items-center justify-between pb-4 mb-4 ">
                    <span class="text-gray-700 dark:text-gray-400 ">
                      Shipping
                    </span>
                    <span class="text-xl font-bold text-gray-700 dark:text-gray-400 ">
                      Free
                    </span>
                  </div>
                  <div class="flex items-center justify-between pb-4 mb-4 ">
                    <span class="text-gray-700 dark:text-gray-400">
                      Order Total
                    </span>
                    <span class="text-xl font-bold text-gray-700 dark:text-gray-400">
                      Rs. {total}.00
                    </span>
                  </div>
                  <h2 class="text-lg text-gray-500 dark:text-gray-400">
                    We offer:
                  </h2>
                  <div class="flex items-center mb-4 ">
                    <a href="#">
                      <img
                        src="https://i.postimg.cc/g22HQhX0/70599-visa-curved-icon.png"
                        alt=""
                        class="object-cover h-16 mr-2 w-26"
                      />
                    </a>
                    <a href="#">
                      <img
                        src="https://i.postimg.cc/HW38JkkG/38602-mastercard-curved-icon.png"
                        alt=""
                        class="object-cover h-16 mr-2 w-26"
                      />
                    </a>
                    <a href="#">
                      <img
                        src="https://i.postimg.cc/HL57j0V3/38605-paypal-straight-icon.png"
                        alt=""
                        class="object-cover h-16 mr-2 w-26"
                      />
                    </a>
                  </div>
                  <div class="flex items-center justify-between ">
                    <Link to={"/checkout"} className="w-full">
                      <button class="block w-full py-4 font-bold text-center text-gray-100 uppercase bg-blue-500 rounded-md hover:bg-blue-600">
                        Checkout
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CartPage;
