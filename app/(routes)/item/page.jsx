import React from "react";

function page() {
  return (
    <div className="flex gap-4">
      <div className="w-[700px]">
        <img
          src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          alt="Shoes"
        />
      </div>
      <div className="px-5 flex flex-col">
        <p className="text-4xl">Jordan Air 2</p>
        <div className="flex items-center justify-items-center mb-10">
          <span className="">5.0</span>
          <div className="rating rating-md rating-half">
            <input type="radio" name="rating-10" className="rating-hidden" />
            <input
              type="radio"
              name="rating-10"
              className="mask mask-star-2 mask-half-1 bg-green-500"
            />
            <input
              type="radio"
              name="rating-10"
              className="mask mask-star-2 mask-half-2 bg-green-500"
            />
            <input
              type="radio"
              name="rating-10"
              className="mask mask-star-2 mask-half-1 bg-green-500"
              defaultChecked
            />
            <input
              type="radio"
              name="rating-10"
              className="mask mask-star-2 mask-half-2 bg-green-500"
            />
            <input
              type="radio"
              name="rating-10"
              className="mask mask-star-2 mask-half-1 bg-green-500"
            />
            <input
              type="radio"
              name="rating-10"
              className="mask mask-star-2 mask-half-2 bg-green-500"
            />
            <input
              type="radio"
              name="rating-10"
              className="mask mask-star-2 mask-half-1 bg-green-500"
            />
            <input
              type="radio"
              name="rating-10"
              className="mask mask-star-2 mask-half-2 bg-green-500"
            />
            <input
              type="radio"
              name="rating-10"
              className="mask mask-star-2 mask-half-1 bg-green-500"
            />
            <input
              type="radio"
              name="rating-10"
              className="mask mask-star-2 mask-half-2 bg-green-500"
            />
          </div>
          <div className="divider divider-horizontal"></div>
          <span>160 Ratings</span>
        </div>
        <span className="text-6xl font-bold">₱1,600.00</span>
        <div className="grid mt-auto gap-5">
          <div className="flex gap-7 justify-center items-center">
            <span className="text-sm">Quantity</span>
            <div className="flex gap-2">
              <button className="btn btn-sm">-</button>
              <span className="text-lg text-center">1</span>
              <button className="btn btn-sm">+</button>
            </div>
          </div>
          <button className="btn">Add to cart</button>
        </div>
      </div>
    </div>
  );
}

export default page;
