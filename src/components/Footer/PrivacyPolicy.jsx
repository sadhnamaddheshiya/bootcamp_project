import React from "react";
import { PhoneIcon } from "@heroicons/react/24/solid";

const PrivacyPolishi = () => {
  return (
    <main className="bg-gray-50 min-h-screen py-6">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white shadow-sm rounded-lg p-8">
        
          {/* Header */}
          <header className="mb-6 text-center">
            <h1 className="font-poppins text-center text-black font-bold 
            text-[24px] leading-[40px] md:font-semibold 
            md:text-[54px] md:leading-[130%] mb-8 md:mb-12">
              Privacy Policy
            </h1>
            {/* <p className="mt-2 text-sm text-gray-600">
              Effective Date: <span className="font-medium">October 2025</span>
            </p> */}
          </header>

          {/* Content */}
          <section className="space-y-6 text-gray-700 leading-relaxed">
            {/* 1. Introduction */}
            <div>
              <h3 className="whitespace-pre-line font-semibold leading-snug tracking-tight
                    text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-gray-900">
                1. Introduction
              </h3>
              <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">
                Welcome to <b>BuildUp Bootcamp</b> (“we”, “our”, “us”). Your
                privacy is important to us. This Privacy Policy explains how we
                collect, use, disclose, and safeguard your information when you
                visit our website <b>buildupbootcamp.com</b>, enroll in our
                programs, or interact with us in any other way. By accessing or
                using our website, you agree to the terms of this Privacy
                Policy.
              </p>
            </div>

            {/* 2. Information We Collect */}
            <div>
              <h3 className="whitespace-pre-line font-semibold leading-snug tracking-tight
                    text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-gray-900">
                2. Information We Collect
              </h3>
              <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">We may collect the following types of information:</p>
              <ul className="list-disc pl-6 space-y-2 text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">
                <li>
                  <b>Personal Information:</b> Name, Email Address, Contact
                  Number, Educational Details, Payment Information, and Address
                  (if applicable).
                </li>
                <li>
                  <b>Non-Personal Information:</b> Browser type, device
                  information, IP address, and website usage statistics.
                </li>
              </ul>
            </div>

            {/* 3. How We Use Your Information */}
            <div>
              <h3 className="whitespace-pre-line font-semibold leading-snug tracking-tight
                    text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-gray-900 ">
                3. How We Use Your Information
              </h3>
              <ul className="list-disc pl-6 space-y-2 text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">
                <li>Process enrollments and payments</li>
                <li>Communicate important updates and announcements</li>
                <li>Improve our services and website experience</li>
                <li>Provide customer support</li>
                <li>Send promotional materials (only with your consent)</li>
                <li>Comply with legal and regulatory obligations</li>
              </ul>
            </div>

            {/* 4. Data Storage and Security */}
            <div>
              <h3 className="whitespace-pre-line font-semibold leading-snug tracking-tight
                    text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-gray-900 ">
                4. Data Storage and Security
              </h3>
              <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">
                Your information is securely stored on encrypted servers. We use
                industry-standard security measures to prevent unauthorized
                access, disclosure, alteration, or destruction of your data.
                However, no system is completely secure, and you acknowledge
                that sharing data online is at your own risk.
              </p>
            </div>

            {/* 5. Sharing of Information */}
            <div>
              <h3 className="whitespace-pre-line font-semibold leading-snug tracking-tight
                    text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-gray-900 ">
                5. Sharing of Information
              </h3>
              <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">
                We do not sell or rent your personal data. Information may be
                shared only with:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">
                <li>Trusted payment gateway partners</li>
                <li>Educational or project collaborators</li>
                <li>Legal authorities, if required by law</li>
              </ul>
              <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">
                All third parties are obligated to protect your data and use it
                only for authorized purposes.
              </p>
            </div>

            {/* 6. Cookies Policy */}
            <div>
              <h3 className="whitespace-pre-line font-semibold leading-snug tracking-tight
                    text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-gray-900 ">
                6. Cookies Policy
              </h3>
              <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">
                We use cookies to enhance your browsing experience and analyze
                website performance. You can disable cookies through your
                browser settings, but please note that some parts of the website
                may not function properly as a result.
              </p>
            </div>

            {/* 7. Your Rights */}
            <div>
              <h3 className="whitespace-pre-line font-semibold leading-snug tracking-tight
                    text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-gray-900">
                7. Your Rights
              </h3>
              <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">You have the right to:</p>
              <ul className="list-disc pl-6 space-y-2 text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">
                <li>Access the personal data we hold about you</li>
                <li>Request correction or deletion of your information</li>
                <li>Withdraw consent for marketing communications</li>
              </ul>
              <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">
                To exercise these rights, please contact us at{" "}
                <a
                  href="mailto:support@buildupbootcamp.com"
                  className="text-blue-600 hover:underline"
                >
                  support@buildupbootcamp.com
                </a>
                .
              </p>
            </div>

            {/* 8. Third-Party Links */}
            <div>
              <h3 className="whitespace-pre-line font-semibold leading-snug tracking-tight
                    text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-gray-900">
                8. Third-Party Links
              </h3>
              <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">
                Our website may contain links to third-party sites. We are not
                responsible for the content, policies, or practices of such
                websites. We recommend reviewing their privacy policies before
                sharing any personal information.
              </p>
            </div>

            {/* 9. Data Retention */}
            <div>
              <h3 className="whitespace-pre-line font-semibold leading-snug tracking-tight
                    text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-gray-900">
                9. Data Retention
              </h3>
              <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">
                We retain your data only for as long as necessary to fulfill the
                purposes outlined in this policy or as required by applicable
                laws and regulations.
              </p>
            </div>

            {/* 10. Changes to This Policy */}
            <div>
              <h3 className="whitespace-pre-line font-semibold leading-snug tracking-tight
                    text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-gray-900">
                10. Changes to This Policy
              </h3>
              <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">
                We may update this Privacy Policy from time to time. Any changes
                will be posted on this page with an updated effective date.
                Please review it periodically to stay informed.
              </p>
            </div>

            {/* 11. Contact Us */}
            <div>
              <h3 className="whitespace-pre-line font-semibold leading-snug tracking-tight
                    text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-gray-900">
                11. Contact Us
              </h3>
              <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">
                If you have any questions, concerns, or complaints about this
                Privacy Policy or our data practices, please contact us at:
              </p>
              <div className="mt-2 text-sm text-gray-700 space-y-1">
                <p className="flex items-center gap-2 text-gray-800">
                  <PhoneIcon className="w-5 h-5 text-orange-500" /> 
                  +91 8810767726
                </p>
                {/* <p>
                  📧{" "}
                  <a
                    href="mailto:admin@buildupbootcamp.com"
                    className="text-blue-600 hover:underline"
                  >
                    admin@buildupbootcamp.com
                  </a>
                </p> */}
                {/* <p>
                  🌐{" "}
                  <a
                    href="https://www.buildupbootcamp.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-blue-600 hover:underline"
                  >
                    www.buildupbootcamp.com
                  </a>
                </p> */}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPolishi;
