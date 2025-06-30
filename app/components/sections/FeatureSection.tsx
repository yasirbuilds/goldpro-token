import Image from "next/image";

const data = [
  {
    img: "/Images/F_1.svg",
    title: "Real Gold Support",
    description:
      "Every GPRO is supported by 1 gram of 22-carat gold, with extra reserves maintained for added security.",
  },
  {
    img: "",
    title: "Discounts Through Staking",
    description:
      "By staking GPRO tokens, you can convert them into GEM NFTs, which represent physical gold, often at a discounted rate, while always being guaranteed at least the weight of each GPRO. This ensures your tokens retain their value and offer potential savings.",
  },
  {
    img: "",
    title: "Fast and Affordable Transactions",
    description:
      "Operating on the Polygon blockchain allows GPRO to offer speedy transactions, typically completed in about 2 seconds, with minimal fees around $0.01.",
  },
  {
    img: "/Images/F_2.svg",
    title: "Regular Proof of Reserves",
    description:
      "Leading firm Grant Thornton regularly verifies the gold reserves backing GPRO, ensuring transparency and trust.",
  },
];

const FeatureSection = () => {
  return (
    <section className="flex flex-col md:flex-row justify-between px-4 md:px-12 py-16" id="feature-section">
      <div className="md:w-[30%]">
        <h2 className="md:text-5xl text-4xl font-bold relative leading-[1.2]">
          Key Features of the <span className="text-[#ffb719]">GoldPro</span>{" "}
          Token
          <span className="absolute left-1 -bottom-5 mt-2 block h-[2.5px] w-[25%] bg-[#ffb719]"></span>
        </h2>
      </div>
      <div className="md:w-[68%] md:border-l md:border-gray-300 md:pl-10 mt-10 md:mt-0">
        <div className="flex flex-col md:flex-row flex-wrap gap-10">
          {data.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-center gap-6 md:p-10 p-6 rounded-xl shadow-lg md:w-[47%]"
            >
              {item.img && (
                <Image
                  src={item.img}
                  alt={`Feature image ${index + 1}`}
                  width={70}
                  height={70}
                />
              )}
              <h3 className="font-bold md:text-2xl text-2xl">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
