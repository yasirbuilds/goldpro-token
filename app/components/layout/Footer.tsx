import React from "react";
import {
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Github,
  MessageCircle,
  ExternalLink,
  Link2,
  Layers,
  BookOpen,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white pt-16 pb-8 px-4 md:px-12">
      <div className="">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* About Us */}
          <div className="space-y-6 text-center md:text-left">
            <h3 className="text-xl font-semibold text-white mb-6 border-b-[1px] border-gray-700 pb-5">
              About Us
            </h3>
            <nav className="flex flex-col space-y-4 items-center md:items-start">
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                IPMB Group
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Team
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200 border-b-[1px] border-gray-700 pb-5"
              >
                Contact Us
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200 mt-2"
              >
                FAQ
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Blog
              </a>
            </nav>
          </div>

          {/* IPMB Ecosystem */}
          <div className="space-y-6 text-center md:text-left">
            <h3 className="text-xl font-semibold text-white mb-6 border-b-[1px] border-gray-700 pb-5">
              IPMB Ecosystem
            </h3>
            <nav className="flex flex-col space-y-4 items-center md:items-start">
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Goldpro Token
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                GEM NFT
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Goldtrace360
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Vantage
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Wallet
              </a>
            </nav>
          </div>

          {/* Transparency */}
          <div className="space-y-6 text-center md:text-left">
            <h3 className="text-xl font-semibold text-white mb-6 border-b-[1px] border-gray-700 pb-5">
              Transparency
            </h3>
            <nav className="flex flex-col space-y-4 items-center md:items-start">
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Proof of Reserves
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Licenses
              </a>
            </nav>
          </div>

          {/* Legal */}
          <div className="space-y-6 text-center md:text-left">
            <h3 className="text-xl font-semibold text-white mb-6 border-b-[1px] border-gray-700 pb-5">
              Legal
            </h3>
            <nav className="flex flex-col space-y-4 items-center md:items-start">
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Terms and Conditions
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                GPRO Staking Terms and Conditions
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                GEM NFT Conversion Terms and Conditions
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Airdrop Terms and Conditions
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Acceptable use policy
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Cookie Policy
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-white transition-colors duration-200"
              >
                Disclaimer
              </a>
            </nav>
          </div>

          {/* Social */}
          <div className="space-y-8 text-center md:text-left">
            <h3 className="text-xl font-semibold text-white mb-6 border-b-[1px] border-gray-700 pb-5">
              Social
            </h3>

            {/* Main Social Icons */}
            <div className="flex flex-wrap gap-3 mb-8 justify-center md:justify-start">
              <a
                href="#"
                className="w-12 h-12  flex items-center justify-center"
              >
                <Twitter size={26} className="text-white" />
              </a>
              <a
                href="#"
                className="w-12 h-12  flex items-center justify-center"
              >
                <Instagram
                  size={26}
                  className="text-white"
                />
              </a>
              <a
                href="#"
                className="w-12 h-12  flex items-center justify-center"
              >
                <Linkedin
                  size={26}
                  className="text-white"
                />
              </a>
              <a
                href="#"
                className="w-12 h-12  flex items-center justify-center"
              >
                <MessageCircle
                  size={26}
                  className="text-white"
                />
              </a>
              <a
                href="#"
                className="w-12 h-12  flex items-center justify-center"
              >
                <ExternalLink
                  size={26}
                  className="text-white"
                />
              </a>
              <a
                href="#"
                className="w-12 h-12  flex items-center justify-center"
              >
                <BookOpen
                  size={26}
                  className="text-white"
                />
              </a>
              <a
                href="#"
                className="w-12 h-12  flex items-center justify-center"
              >
                <Youtube size={26} className="text-white" />
              </a>
            </div>

            {/* GPRO Information */}
            <div className="space-y-4">
              <h4 className="text-lg font-medium text-white border-b-[1px] border-gray-700 pb-5">
                GPRO Information
              </h4>
              <div className="flex gap-3 justify-center md:justify-start">
                <a
                  href="#"
                  className="w-12 h-12  flex items-center justify-center"
                >
                  <Link2 size={26} className="text-white" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12  flex items-center justify-center"
                >
                  <ExternalLink
                    size={26}
                    className="text-white"
                  />
                </a>
                <a
                  href="#"
                  className="w-12 h-12  flex items-center justify-center"
                >
                  <Link2 size={26} className="text-white" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12  flex items-center justify-center"
                >
                  <ExternalLink
                    size={26}
                    className="text-white"
                  />
                </a>
              </div>
            </div>

            {/* GEM NFT Information */}
            <div className="space-y-4 border-b-[1px] border-gray-700 pb-5">
              <h4 className="text-lg font-medium text-white">
                GEM NFT Information
              </h4>
              <div className="flex gap-3 justify-center md:justify-start">
                <a
                  href="#"
                  className="w-12 h-12  flex items-center justify-center"
                >
                  <Link2 size={26} className="text-white" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12  flex items-center justify-center"
                >
                  <Link2 size={26} className="text-white" />
                </a>
              </div>
            </div>

            {/* Developers */}
            <div className="space-y-4 border-b-[1px] border-gray-700 pb-5">
              <h4 className="text-lg font-medium text-white">Developers</h4>
              <div className="flex gap-3 justify-center md:justify-start">
                <a
                  href="#"
                  className="w-12 h-12  flex items-center justify-center"
                >
                  <Github
                    size={26}
                    className="text-white"
                  />
                </a>
                <a
                  href="#"
                  className="w-12 h-12  flex items-center justify-center"
                >
                  <Layers
                    size={26}
                    className="text-white"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t-[1px] border-gray-700 pt-6 mt-16 flex flex-col md:flex-row justify-center md:justify-between items-center gap-4 md:gap-0 text-center md:text-left">
          <div>
            <Link href="/">
              <Image
                src="/Images/Logo_white.png"
                alt="Logo"
                width={150}
                height={34}
              />
            </Link>
          </div>
          <div>© Copyright 2025 IPMB.</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
