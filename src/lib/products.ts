export interface Product {
  label: string;
  title: string;
  slug: string;
  description: string;
  description2: string;
  buttonText: string;
  image: string;
  color: string;
}

export const PRODUCTS: Product[] = [
  {
    label: "محصولات ما",
    title: "صدرا",
    slug: "sadra",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
    description2:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    buttonText: "مشاهده بیشتر",
    image: "/images/section/product/product-image-1.png",
    color: "#2A92E5",
  },
  {
    label: "محصولات ما",
    title: "آهن افزار",
    slug: "ahanafzar",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
    description2:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    buttonText: "مشاهده بیشتر",
    image: "/images/section/product/product-image-2.png",
    color: "#EF7C00",
  },
  {
    label: "محصولات ما",
    title: "سامانه مودیان",
    slug: "movadian",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است",
    description2:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با استفاده از طراحان گرافیک است.",
    buttonText: "مشاهده بیشتر",
    image: "/images/section/product/product-image-3.png",
    color: "#16A34A",
  },
];
