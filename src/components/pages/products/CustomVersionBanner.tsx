import React from "react";
import Image from "next/image";
import { CustomButton } from "@/components/custom-ui";

const CustomVersionBanner = () => {
  const businessTypes = [
    {
      image: "/images/product-page/shop-4.png",
      label: "کسب و کارهای کوچک و متوسط",
      width: 120,
      height: 100,
    },
    {
      image: "/images/product-page/shop-3.png",
      label: "کسب و کارهای کوچک و متوسط",
      width: 120,
      height: 100,
    },
    {
      image: "/images/product-page/shop-2.png",
      label: "کسب و کارهای بزرگ",
      width: 83,
      height: 79,
    },
    {
      image: "/images/product-page/shop-1.png",
      label: "کسب و کارهای کوچک و متوسط",
      width: 84,
      height: 81,
    },
  ];

  return (
    <section className="w-full py-16 md:py-20 lg:py-24">
      <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4 2xl:px-0">
        {/* Banner Container */}
        <div
          className="flex flex-col items-center p-10 md:p-12 lg:py-[60px] lg:px-[120px] gap-12 w-full rounded-[40px]"
          style={{
            background:
              "linear-gradient(283.17deg, #004171 0.6%, #3DADFF 100%)",
          }}
        >
          {/* Title Section */}
          <div className="flex flex-col items-center gap-5 w-full max-w-[948px]">
            <h1 className="w-full text-3xl md:text-4xl lg:text-[36px] font-semibold leading-tight lg:leading-[56px] text-center text-white-main">
              نسخه <span className="text-secondary-main">اختصاصی</span> مناسب
              کسب و کار شما
            </h1>
            <p className="w-full text-lg md:text-xl lg:text-2xl font-normal leading-relaxed lg:leading-[38px] text-center text-white-main">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
              ستون و سطرآنچنان که لازم است
            </p>
          </div>

          {/* Business Types Grid */}
          <div className="flex flex-row flex-wrap justify-between items-start gap-2.5 w-full max-w-[1176px]">
            {businessTypes.map((business, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-2 mx-auto"
                style={{
                  width: index === 2 ? "139px" : "220px",
                }}
              >
                {/* Image Container */}
                <div
                  className="relative flex items-center justify-center"
                  style={{
                    width: `${business.width}px`,
                    height: "100px",
                  }}
                >
                  <Image
                    src={business.image}
                    alt={business.label}
                    width={business.width}
                    height={business.height}
                    className="object-contain"
                  />
                </div>

                {/* Label */}
                <p
                  className="text-base font-medium leading-[30px] text-center text-white"
                  style={{
                    width: index === 2 ? "139px" : "220px",
                  }}
                >
                  {business.label}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <CustomButton
            size="lg"
            className="w-[217px] h-12 px-5 py-3.5 rounded-xl text-white"
            style={{ background: "#EF7C00" }}
          >
            درخواست بسته اختصاصی{" "}
          </CustomButton>
        </div>
      </div>
    </section>
  );
};

export default CustomVersionBanner;
