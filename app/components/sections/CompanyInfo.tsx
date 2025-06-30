"use client"

import React from 'react';
import { ChevronUp } from 'lucide-react';

const CompanyInfo: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="bg-[#161920] text-[#999] py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-6 text-sm leading-relaxed">
          {/* Company Information */}
          <div>
            <h3 className=" font-medium ">Company Information:</h3>
            <p>
              <span className="">IPMB BULLION s.r.o.</span> is a Czech-licensed Virtual Asset Service Provider (VASP), specializing in the tokenization of gold and offering a gold-backed cryptocurrency and related services.
            </p>
          </div>

          {/* License and Registration */}
          <div>
            <h3 className=" font-medium ">License and Registration:</h3>
            <p>
              <span className="">IPMB BULLION s.r.o.</span> is registered in the Czech Republic under company registration number [19796901]. Our principal office is located at Chudenická 1059/30, 102 00, Praha 10 - Hostivař.
            </p>
          </div>

          {/* Regulatory Compliance */}
          <div>
            <h3 className=" font-medium ">Regulatory Compliance:</h3>
            <p>
              <span className="">IPMB BULLION s.r.o.</span> adheres to all relevant financial regulations, including Anti-Money Laundering (AML) and Countering the Financing of Terrorism (CFT) requirements. We enforce a strict Know Your Customer (KYC) policy in line with the EU&apos;s 5th Anti-Money Laundering Directive and other international standards.
            </p>
          </div>

          {/* Risk Disclosure */}
          <div>
            <h3 className=" font-medium ">Risk Disclosure:</h3>
            <p>
              Cryptocurrency transactions involve inherent risks due to the volatile nature of virtual assets. The value of GoldPro Tokens may fluctuate, and there is no guarantee of future performance. Participants should conduct their own research and assess their risk tolerance before engaging in cryptocurrency transactions.
            </p>
          </div>

          {/* Privacy and Data Protection */}
          <div>
            <h3 className=" font-medium ">Privacy and Data Protection:</h3>
            <p>
              We are committed to protecting your personal information. For details on how we collect, use, and safeguard your data, please refer to our Privacy Policy{' '}
              <a href="https://ipmb.com/privacy-policy/" className=" hover:text-blue-300 underline transition-colors duration-200">
                https://ipmb.com/privacy-policy/
              </a>
            </p>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className=" font-medium ">Contact Us:</h3>
            <p>
              For inquiries or support, please reach out to us at{' '}
              <a href="mailto:info@ipmb.com" className=" hover:text-blue-300 underline transition-colors duration-200">
                info@ipmb.com
              </a>
            </p>
          </div>
        </div>

        {/* To Top Button */}
        <div className="flex justify-center mt-16">
          <button
            onClick={scrollToTop}
            className="flex items-center cursor-pointer text-gray-400 hover:text-white transition-colors duration-200 group"
          >
            <span className="mr-2">To Top</span>
            <ChevronUp size={20} className="" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default CompanyInfo;