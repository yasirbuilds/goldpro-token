import Image from "next/image";
import DatabaseIcon from "../assets/Icons/DatabaseIcon";
import Link from "next/link";

const GetSection = () => {
  return (
    <section className="bg-[#161920] py-20 px-4" id="get-section">
      <div className="md:w-6/12 mx-auto flex flex-col items-center justify-center md:h-[50vh] h-[40vh] border border-[#ffb719] rounded-xl">
        <h2 className="md:text-5xl text-2xl font-bold text-center mb-6 text-white">
          Get <span className="text-[#ffb719]">GPRO!</span>{" "}
        </h2>
        <Image
          src="/Images/BitMart.svg"
          alt="Logo"
          width={150}
          height={160}
          className="w-[250px] h-auto"
        />
        <div className="flex justify-center gap-6 items-center my-10 w-full md:px-14 px-4">
          <div className="w-full h-[1px] bg-gray-700"></div>
          <div className="w-[10px]">
            <div className="bg-[#ffb719] rounded-full h-2 w-2"></div>
          </div>
          <div className="w-full h-[1px] bg-gray-700"></div>
        </div>
        <Link target="blank" href="https://ipmb.com/tokenomics/" className="flex gap-4 items-center">
          <div>
            <DatabaseIcon />
          </div>
          <div className="text-white">View Tokenomics here</div>
          <div>
            <Image src="/Images/arrow_.svg" alt="Logo" width={34} height={34} />
          </div>
        </Link>
      </div>
    </section>
  );
};

export default GetSection;
