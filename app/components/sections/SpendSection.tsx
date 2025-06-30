import Image from "next/image";

const card = [
  "/Images/Card_Img_2.png",
  "/Images/Card_Img_3.png",
  "/Images/Card_Img_4.png",
];

const SpendSection = () => {
  return (
    <section className="bg-[url('/Images/Spend_BG.webp')] bg-cover bg-center" id="spend-section">
      <h2 className="md:text-5xl text-2xl font-bold relative leading-[1.2] text-center py-16">
        Spend your <span className="text-[#ffb719]">GPRO!</span>{" "}
        <span className="absolute left-1/2  -bottom-16 mt-2 block h-[100px] w-[2.5px] bg-[#ffb719]"></span>
      </h2>
      <div className="md:w-9/12 mx-auto flex flex-col md:flex-row justify-between items-center mt-20">
        <div className="md:w-[25%]">
          <Image
            src="/Images/Card_Img_1.svg"
            alt="Logo"
            width={300}
            height={160}
            className="w-[300px] h-auto"
          />
        </div>
        <div className="md:w-[75%] flex flex-col md:flex-row gap-10 md:border-l md:border-gray-300 md:pl-10 md:ml-20 mt-10 md:mt-0">
          {card.map((item, index) => (
            <div key={index} className="rounded-xl shadow-lg px-12 py-8 bg-white">
              <Image
                src={item}
                alt={`Card Image ${index + 1}`}
                width={300}
                height={160}
                className="w-[250px] h-auto"
              />
            </div>
          ))}
        </div>
      </div>
      <div className="md:w-9/12 mx-auto flex flex-col md:flex-row justify-between items-center mb-20 mt-10">
        <div className="md:w-[25%]">
          <Image
            src="/Images/Card_Img_5.svg"
            alt="Logo"
            width={250}
            height={160}
            className="w-[250px] h-auto"
          />
        </div>
        <div className="md:w-[75%] md:border-l md:border-gray-300 md:pl-10 md:ml-20 mt-10 md:mt-0">
          <h2 className="md:text-[110px] text-5xl font-bold text-center text-[#999999]">
            Coming Soon
          </h2>
        </div>
      </div>
    </section>
  );
};

export default SpendSection;
