import React from "react";
import { Link } from "react-router-dom";

const CheckOutPage = () => {
  return (
    <>
      <section class="flex items-center bg-stone-200 lg:h-auto font-poppins dark:bg-gray-700 ">
        <div class="justify-center flex-1 px-4 py-6 mx-auto max-w-7xl lg:py-4 md:px-6">
          <div class="p-8 bg-gray-50 dark:bg-gray-800">
            <h2 class="mb-8 text-4xl font-bold dark:text-gray-400">
              Shipping Details
            </h2>
            <div id="left-child" class="flex flex-wrap -mx-4">
              <div class="w-full mb-8 md:w-8/12 md:mb-0 md:px-4">
                <div class="py-4 border-t-2 border-gray-300 dark:border-gray-700 xl:mb-4">
                  <div id="left" className="w-full bg-green-400 ">
                    <div className="bg-gray-50 dark:bg-gray-900  h-full lg:py-0 lg:p-6">
                      <form
                        action=""
                        onSubmit={(e) => {
                          // e.preventDefault()
                          // get_registration_token(email,password,password2,name);
                        }}
                      >
                        <div id="login" className="flex flex-col gap-4 ">
                          <div className="relative flex flex-wrap flex-col md:w-3/5">
                            <div className="w-full tracking-widest py-1 text-sm font-semibold text-gray-500  dark:text-gray-300 dark:bg-gray-800">
                              {" "}
                              Full Name
                            </div>
                            <input
                              type="text"
                              className="bg-blue-50 relative w-full  pl-4 py-2   text-sm border-2 border-gray-300 rounded dark:text-gray-300 dark:border-gray-700 dark:bg-gray-700 md:mb-0"
                              placeholder="Enter Your Name"
                              required
                              // value={name}
                              // onChange={(e)=>{Setname(e.target.value)}}
                            />
                          </div>
                          <div className="relative flex flex-wrap md:w-3/5">
                            <div className="w-full tracking-widest py-1 text-sm font-semibold text-gray-500 dark:text-gray-300 dark:bg-gray-800">
                              {" "}
                              Email Address
                            </div>
                            <input
                              type="text"
                              className="bg-blue-50 relative w-full  pl-4 py-2   text-sm border-2 border-gray-300 rounded dark:text-gray-300 dark:border-gray-700 dark:bg-gray-700 md:mb-0"
                              placeholder="yourname@gmail.com"
                              required
                              // value={name}
                              // onChange={(e)=>{Setname(e.target.value)}}
                            />
                          </div>
                          <div className="relative flex flex-wrap md:w-3/5">
                            <div className="w-full py-1 tracking-widest text-sm font-semibold text-gray-500 dark:text-gray-300 dark:bg-gray-800">
                              {" "}
                              Phone
                            </div>
                            <input
                              type="phone"
                              className="bg-blue-50 relative w-full  pl-4 py-2   text-sm border-2 border-gray-300 rounded dark:text-gray-300 dark:border-gray-700 dark:bg-gray-700 md:mb-0"
                              placeholder="+91 0000000000"
                              required
                              // value={email}
                              // onChange={(e)=>{Setemail(e.target.value)}}
                            />
                          </div>

                          <div className="relative flex flex-wrap ">
                            <div className="w-full py-1 tracking-widest text-sm font-semibold text-gray-500 dark:text-gray-300 dark:bg-gray-800">
                              {" "}
                              Street Address
                            </div>
                            <input
                              type="address"
                              className="bg-blue-50 relative w-full  pl-4 py-2   text-sm border-2 border-gray-300 rounded dark:text-gray-300 dark:border-gray-700 dark:bg-gray-700 md:mb-0"
                              placeholder="B-92 E-6 Azad Nagar , Highway Road , India"
                              required
                              // value={email}
                              // onChange={(e)=>{Setemail(e.target.value)}}
                            />
                          </div>

                          <div className="relative flex flex-col gap-4 md:gap-10 md:flex-row ">
                            <div className="md:w-1/2">
                              <div className=" py-1 tracking-widest text-sm font-semibold text-gray-500  dark:text-gray-300 dark:bg-gray-800">
                                {" "}
                                City
                              </div>
                              <input
                                type="City"
                                className="bg-blue-50 relative w-full  pl-4 py-2   text-sm border-2 border-gray-300 rounded dark:text-gray-300 dark:border-gray-700 dark:bg-gray-700 md:mb-0"
                                placeholder="Bhopal"
                                required
                                // value={email}
                                // onChange={(e)=>{Setemail(e.target.value)}}
                              />
                            </div>

                            <div className="md:w-1/2">
                              <div className=" py-1 tracking-widest text-sm font-semibold text-gray-500 dark:text-gray-300 dark:bg-gray-800">
                                {" "}
                                State
                              </div>
                              <input
                                type="State"
                                className="bg-blue-50 relative w-full  pl-4 py-2   text-sm border-2 border-gray-300 rounded dark:text-gray-300 dark:border-gray-700 dark:bg-gray-700 md:mb-0"
                                placeholder="Madhya Pradesh"
                                required
                                // value={email}
                                // onChange={(e)=>{Setemail(e.target.value)}}
                              />
                            </div>
                          </div>

                          <button
                            className="mt-2 w-full p-2 font-semibold text-base bg-emerald-300 rounded dark:bg-blue-500 hover:shadow-[inset_0px_0px_10px_20px_rgba(0,0,0,0.06)]"
                            type="submit"
                          >
                            Save & Continue
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
                {/* <div class="divider">OR</div> */}
                <div className="py-4 border-b-2 border-t-2 border-gray-300 md:p-8 ">
                  <div className="w-full mb-4 tracking-widest py-1 text-sm font-semibold text-gray-500  dark:text-gray-300 dark:bg-gray-800">
                    {" "}
                    Select Address
                  </div>
                  <section className="flex flex-col md:flex-row gap-4">
                  <div className="relative w-full bg-blue-50 border-2 border-gray-300 p-4 ">
                    <div className="flex flex-col">
                    <i className="uil uil-user-square text-xl"></i>
                    <i className="uil uil-envelope text-xl"></i>
                    <i className="uil uil-phone text-xl"></i>
                    <i className="uil uil-location-pin-alt text-xl"></i>
                    </div>
                    <div className="absolute top-0 right-0 ">
                    <button
                      className="flex h-6 w-6 items-center justify-center text-black hover:text-red-500"
                      // onClick={() => {
                      //   deleteMethod(item?.product_id?.id);
                      // }}
                    >
                      <i className="uil uil-times-circle text-xl "></i>
                    </button>
                  </div>
                  </div>
                  <div className="relative w-full bg-blue-50 border-2 border-gray-300 p-4 ">
                    <div className="flex flex-col">
                    <i className="uil uil-user-square text-xl"></i>
                    <i className="uil uil-envelope text-xl"></i>
                    <i className="uil uil-phone text-xl"></i>
                    <i className="uil uil-location-pin-alt text-xl"></i>
                    </div>
                    <div className="absolute top-0 right-0 ">
                    <button
                      className="flex h-6 w-6 items-center justify-center text-black hover:text-red-500"
                      // onClick={() => {
                      //   deleteMethod(item?.product_id?.id);
                      // }}
                    >
                      <i className="uil uil-times-circle text-xl "></i>
                    </button>
                  </div>
                  </div>
                  
                  </section>
                </div>
              </div>
              <div class="w-full px-4 md:w-4/12">
                <div class="p-6 border border-blue-100 dark:bg-gray-900 dark:border-gray-900 bg-blue-50 md:p-8">
                  <h2 class="mb-8 text-3xl font-bold text-gray-700 dark:text-gray-400">
                    Order Summary
                  </h2>
                  <div class="flex items-center justify-between pb-4 mb-4 border-b border-gray-300 dark:border-gray-700 ">
                    <span class="text-gray-700 dark:text-gray-400">
                      Total Items
                    </span>
                    <span class="text-xl font-bold text-gray-700 dark:text-gray-400 ">
                      {" "}
                      x 10{" "}
                    </span>
                  </div>
                  <div class="flex items-center justify-between pb-4  ">
                    <span class="text-gray-700 dark:text-gray-400 ">
                      Shipping Charges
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
                      Rs. 1000.00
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
                    <Link to={"/payment"} className="h-full w-full">
                    <button class="block w-full py-4 font-bold text-center text-gray-100 uppercase bg-blue-500 rounded-md hover:bg-blue-600">
                      Proceed to Payment{" "}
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

export default CheckOutPage;
