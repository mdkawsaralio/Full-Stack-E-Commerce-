import React from "react";
// change to your image path

function DashboardTop({ name = "Cameron" }) {
  return (
    <div className="relative flex w-full items-center justify-between overflow-hidden rounded-lg border border-[rgba(0,0,0,.1)] bg-gray-50 px-6 py-8 mt-16 ">
      {/* text */}
      <div className="max-w-full md:max-w-[60%]">
        <h1 className="m-0 text-3xl font-bold leading-tight text-black md:text-4xl">
          Wellcome back!,
          <br />
          {name} <span>👋</span>
        </h1>

        <p className="mt-4 text-[15px] text-gray-700">
          Here&apos;s what&apos;s happening on your store today. See the
          statistics at once.
        </p>
      </div>

      {/* illustration (hidden on small screens) */}
      <img
        src="https://img.magnific.com/free-vector/shop-with-sign-we-are-open_23-2148562565.jpg?semt=ais_hybrid&w=740&q=80"
        alt="Store illustration"
        className="pointer-events-none hidden h-[270px] w-auto shrink-0 object-contain md:block"
      />
    </div>
  );
}

export default DashboardTop;
