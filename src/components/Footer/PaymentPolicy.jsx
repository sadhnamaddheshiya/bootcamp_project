import React from "react";
import { PhoneIcon } from "@heroicons/react/24/solid";

const PaymentPolicy = () => {
  return (
    <main className="bg-gray-50 min-h-screen py-6">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white shadow-sm rounded-lg p-8">
          {/* Header */}
          <header className="mb-6 text-center">
            <h1
              className="font-poppins text-center text-black font-bold 
              text-[24px] leading-[40px] md:font-semibold 
              md:text-[54px] md:leading-[130%] mb-8 md:mb-12"
            >
              Payment Policy
            </h1>
            {/* <p className="mt-2 text-sm text-gray-600">
              Effective Date: <span className="font-medium">15/10/2025</span>
            </p> */}
          </header>

          {/* Content */}
          <section className="space-y-6 text-gray-700 leading-relaxed">
            {/* 1. Intro */}
            <div>
              <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight opacity-90">
                At <b>Buildup Bootcamp</b>, we value transparency and fairness in
                all financial transactions. This Payment Policy outlines the
                accepted modes of payment, invoice process, and related terms
                for all students enrolling in our programs.
              </p>
            </div>

            {/* 1. Accepted Payment Modes */}
            <div>
              <h3
                className="font-semibold leading-snug tracking-tight
                text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px]
                text-gray-900"
              >
                1. Accepted Payment Modes
              </h3>
              <p className="text-[13px] md:text-[14px] leading-tight mt-2 opacity-90">
                We primarily encourage and prefer digital payments for the ease
                and security of both students and our organization. Students can
                make payments through any of the following modes:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-2 text-[13px] md:text-[14px] leading-tight opacity-90">
                <li>UPI (Google Pay, PhonePe, Paytm, etc.)</li>
                <li>Net Banking</li>
                <li>Credit/Debit Cards</li>
                <li>
                  Online Payment Gateways via our official website –{" "}
                  <b>buildupbootcamp.com</b>
                </li>
              </ul>
            </div>

            {/* 2. Cash Payments */}
            <div>
              <h3
                className="font-semibold leading-snug tracking-tight
                text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px]
                text-gray-900"
              >
                2. Cash Payments
              </h3>
              <p className="text-[13px] md:text-[14px] leading-tight mt-2 opacity-90">
                Although digital payments are preferred, cash payments are also
                accepted under specific conditions:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-2 text-[13px] md:text-[14px] leading-tight opacity-90">
                <li>
                  In case of cash payment, students must ensure that an official
                  invoice is generated at the time of payment.
                </li>
                <li>
                  The official invoice and payment receipt will always be sent
                  to the student’s registered email address within 24 hours of
                  payment confirmation.
                </li>
                <li>
                  Students are strictly advised not to make any cash payment
                  without verifying the issuance of a valid digital invoice from
                  Buildup Bootcamp’s official system.
                </li>
              </ul>
            </div>

            {/* 3. Invoice & Record Keeping */}
            <div>
              <h3
                className="font-semibold leading-snug tracking-tight
                text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px]
                text-gray-900"
              >
                3. Invoice & Record Keeping
              </h3>
              <p className="text-[13px] md:text-[14px] leading-tight mt-2 opacity-90">
                Every payment—digital or cash—will be accompanied by a unique
                transaction or receipt number, which must be preserved by the
                student for future reference. Buildup Bootcamp maintains a
                transparent digital record of all payments and invoices,
                accessible upon request for verification purposes.
              </p>
            </div>

            {/* 4. Payment Confirmation */}
            <div>
              <h3
                className="font-semibold leading-snug tracking-tight
                text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px]
                text-gray-900"
              >
                4. Payment Confirmation
              </h3>
              <p className="text-[13px] md:text-[14px] leading-tight mt-2 opacity-90">
                Enrollment to any program will be considered confirmed only
                after full payment of the program fee. Students will receive an
                official payment confirmation email and enrollment acknowledgment
                from Buildup Bootcamp within 24 hours of successful payment.
              </p>
            </div>

            {/* 5. Fraud & Misrepresentation */}
            <div>
              <h3
                className="font-semibold leading-snug tracking-tight
                text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px]
                text-gray-900"
              >
                5. Fraud & Misrepresentation
              </h3>
              <p className="text-[13px] md:text-[14px] leading-tight mt-2 opacity-90">
                Buildup Bootcamp will not be responsible for any transaction
                made through unauthorized persons or unofficial channels.
                Students are advised to verify that they are paying only through
                authorized staff or the official website.
              </p>
            </div>

            {/* 6. Contact for Payment Assistance */}
            <div>
              <h3
                className="font-semibold leading-snug tracking-tight
                text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px]
                text-gray-900"
              >
                6. Contact for Payment Assistance
              </h3>
              <p className="text-[13px] md:text-[14px] leading-tight mt-2 opacity-90">
                For any payment-related concerns, invoice verification, or
                transaction support, students can reach out to:
              </p>
              <div className="mt-2 text-sm text-gray-700 space-y-1">
                {/* <p className="flex items-center gap-2 text-gray-800">
                  <PhoneIcon className="w-5 h-5 text-orange-500" />
                  +91 8810767726
                </p> */}
                <p>
                  📧{" "}
                  <a
                    href="mailto:support@buildupbootcamp.com"
                    className="text-blue-600 hover:underline"
                  >
                    support@buildupbootcamp.com
                  </a>
                </p>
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

export default PaymentPolicy;
