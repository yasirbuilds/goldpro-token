import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="bg-[url('/Images/Hero_BG.webp')] bg-cover bg-center min-h-screen flex items-center justify-center px-4">
      <div className="flex flex-col md:flex-row items-center justify-center md:w-9/12 mx-auto gap-12 md:gap-0 md:mt-20 mt-28 pb-10 md:pb-0">
        <div className="md:w-1/2 w-10/12 z-10">
          <Image
            src="/Images/Hero_Img.webp"
            alt="Hero Image"
            width={420}
            height={420}
          />
        </div>
        <div className="md:w-1/2 w-full">
          <h1 className="font-bold md:text-2xl text-xl">
            The GoldPro Token (GPRO) is a digital token backed by gold, designed
            for everyday use and savings. Each GPRO represents 1 gram of
            22-carat gold, ensuring real value. It’s built on the Polygon
            blockchain, known for quick transactions (about 2 seconds) and low
            fees (around $0.01 per transaction).
          </h1>
        </div>
      </div>
      <div className="absolute -bottom-[180px] -left-[130px] hidden md:block">
        <Image
          src="/Images/Hero_Icon.svg"
          alt="Hero Icon"
          width={1050}
          height={800}
        />
      </div>
    </section>
  );
};

export default HeroSection;
