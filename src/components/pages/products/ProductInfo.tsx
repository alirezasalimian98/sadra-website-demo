import { Icon } from "@iconify/react";
import Image from "next/image";

interface ProductInfoProps {
  productName: string;
}

const SPECS = [
  {
    id: 1,
    icon: "/images/icons/spec-icon-1.svg",
    title: "ویژگی اول",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
  },
  {
    id: 2,
    icon: "/images/icons/spec-icon-2.svg",
    title: "ویژگی دوم",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
  },
  {
    id: 3,
    icon: "/images/icons/spec-icon-3.svg",
    title: "ویژگی سوم",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
  },
];

export function ProductInfo({ productName }: ProductInfoProps) {
  return (
    <section className="w-full py-12 lg:py-16">
      <div className="w-full max-w-[390px] sm:max-w-xl md:max-w-[640px] lg:max-w-4xl xl:max-w-[1160px] 2xl:max-w-[1416px] mx-auto px-4 2xl:px-0">
        <div className="flex flex-col items-start gap-8 lg:gap-12">
          {/* Title Section */}
          <div className="flex flex-col items-start gap-5 w-full">
            {/* Label */}
            <p className="body-3 text-gray-600 text-right w-full">
              یک جمله مشخصه محصول
            </p>

            {/* Product Name */}
            <h2 className="h2 text-right w-full">{productName}</h2>

            {/* Long Description */}
            <p className="body-1 text-gray-800 text-justify w-full leading-[30px]">
              لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
              استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در
              ستون و سطرآنچنان که لازم است. لورم ایپسوم متن ساختگی با تولید
              سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است
              چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم
              است. لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و
              با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است لورم ایپسوم متن ساختگی با تولید
              سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است
              چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم
              است. لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و
              با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله
              در ستون و سطرآنچنان که لازم است.
            </p>
          </div>

          {/* Specs - 3 Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {SPECS.map((spec) => (
              <div
                key={spec.id}
                className="flex flex-col items-start gap-4 w-full"
              >
                {/* Icon */}
                <div className="relative w-8 h-8 text-secondary-main">
                  <Icon
                    icon="fluent:building-home-16-regular"
                    width="32"
                    height="32"
                  />
                </div>

                {/* Title with Border */}
                <div className="flex  items-center gap-2 w-full">
                  <div
                    className="w-0 h-12 border-fill-active"
                    // style={{ transform: "rotate(90deg)" }}
                  />
                  <p className="body-2 text-gray-700 text-right flex-grow">
                    {spec.title}
                  </p>
                </div>

                {/* Description */}
                <p className="body-1 text-gray-800 text-justify w-full leading-[30px]">
                  {spec.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
