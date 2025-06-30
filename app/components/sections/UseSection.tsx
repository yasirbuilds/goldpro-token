import Image from "next/image";
import Link from "next/link";

const data = [
  {
    img: "/Images/U_1.svg",
    title: "Savings",
    description:
      "Staking GPRO can act as a safeguard against inflation, preserving your purchasing power over time.",
  },
  {
    img: "",
    title: "Exclusive Discounts",
    description:
      "Holding GPRO may grant access to special deals and discounts with various retailers and services.",
  },
];

const stakingData = [
  { period: 3, discount: "2 %" },
  { period: 6, discount: "5 %" },
  { period: 9, discount: "8 %" },
  { period: 12, discount: "11 %" },
];

const UseSection = () => {
  return (
    <section className="flex flex-col md:flex-row justify-between px-4 md:px-12 py-16" id="use-section">
      <div className="md:w-[30%]">
        <h2 className="md:text-5xl text-4xl font-bold relative leading-[1.2]">
          Uses of GPRO
          <span className="absolute left-1 -bottom-5 mt-2 block h-[2.5px] w-[25%] bg-[#ffb719]"></span>
        </h2>
      </div>
      <div className="md:w-[68%] md:border-l md:border-gray-300 md:pl-10 md:mt-0 mt-10">
        <div className="flex flex-col md:flex-row flex-wrap gap-10 mb-10">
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
        <p className="md:text-xl text-lg leading-[1.5] text-[#444]">
          GPRO combines the reliability of gold with the convenience of digital
          currency, offering a secure and efficient way to manage your finances.
        </p>
        <div className="mt-10 border-t border-gray-300 pt-10">
          <h3 className="font-bold md:text-2xl text-xl">Staking details</h3>
          <div className="overflow-hidden mt-8">
            {/* Table Header */}
            <div className="md:grid grid-cols-2 md:grid-cols-2 flex text-sm md:text-base bg-[#fafafa]">
              <div className="p-4 font-medium w-[40%]">Staking Period</div>
              <div className="p-4 font-medium text-center md:text-start w-[60%] md:w-full">
                Minimum guaranteed discount percentage
              </div>
            </div>

            {/* Table Rows */}
            {stakingData.map((item, index) => (
              <div
                key={index}
                className={`grid grid-cols-2 md:grid-cols-2 transition-colors hover:bg-muted/30 ${
                  index % 2 === 0
                    ? "bg-white hover:bg-[#edecec]"
                    : "bg-[#fafafa] hover:bg-[#edecec]"
                }`}
              >
                <div className="p-4 text-foreground font-medium md:pl-16 pl-12">
                  {item.period}
                </div>
                <div className="p-4 text-muted-foreground md:pl-36 pl-8">
                  {item.discount}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link href="https://ipmb.com/2024/11/07/ipmb-staking-to-be-launched-november-2024/" target="_blank">
              <button className="bg-black text-white hover:bg-gray-800 px-8 py-3 rounded-md font-medium cursor-pointer">
                More Info
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseSection;
