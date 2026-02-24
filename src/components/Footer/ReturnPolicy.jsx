import React from "react";
import { EnvelopeIcon, PhoneIcon } from "@heroicons/react/24/solid";

const ReturnPolicy = () => {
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
              Return & Refund Policy
            </h1>
            {/* <p className="mt-2 text-sm text-gray-600">
              Effective Date: <span className="font-medium">15/10/2025</span>
            </p> */}
          </header>

          {/* Content */}
          <section className="space-y-6 text-gray-700 leading-relaxed">
            {/* 1 */}
            <div>
              <h3 className="font-semibold text-[16px] md:text-[18px] text-gray-900">
                1. General Policy
              </h3>
              <p className="text-[13px] md:text-[14px] mt-2 opacity-90">
                At <b>Buildup Bootcamp</b>, we aim to provide high-quality
                pre-employment corporate training programs. Since our courses
                involve personalized mentorship and proprietary materials from
                the start, a <b>No Refund Policy</b> applies after enrollment
                confirmation.
              </p>
            </div>

            {/* 2 */}
            <div>
              <h3 className="font-semibold text-[16px] md:text-[18px] text-gray-900">
                2. Enrollment Confirmation
              </h3>
              <p className="text-[13px] md:text-[14px] mt-2 opacity-90">
                Enrollment is confirmed once the student pays the program fee
                (full or partial). After confirmation, learning materials and
                mentorship access begin, making the enrollment
                non-refundable and non-transferable.
              </p>
            </div>

            {/* 3 */}
            <div>
              <h3 className="font-semibold text-[16px] md:text-[18px] text-gray-900">
                3. Refund Eligibility (Special Circumstances)
              </h3>
              <p className="text-[13px] md:text-[14px] mt-2 opacity-90">
                Refunds are allowed only in rare cases with valid proof and
                management approval:
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-2 text-[13px] md:text-[14px] opacity-90">
                <li>
                  <b>Duplicate payment:</b> Extra amount refunded within 7–10
                  working days.
                </li>
                <li>
                  <b>Program cancellation:</b> If Buildup Bootcamp cancels the
                  program before start, a 100% refund applies.
                </li>
                <li>
                  <b>Technical errors:</b> Failed payments auto-refunded by
                  payment gateway within 5–7 days.
                </li>
              </ul>
            </div>

            {/* 4 */}
            <div>
              <h3 className="font-semibold text-[16px] md:text-[18px] text-gray-900">
                4. Transfer and Replacement Policy
              </h3>
              <p className="text-[13px] md:text-[14px] mt-2 opacity-90">
                Enrollments are non-transferable. Batch or mode changes depend
                on management approval and may include extra administrative
                fees.
              </p>
            </div>

            {/* 5 */}
            <div>
              <h3 className="font-semibold text-[16px] md:text-[18px] text-gray-900">
                5. Refund Request Procedure
              </h3>
              <p className="text-[13px] md:text-[14px] mt-2 opacity-90">
                Refund requests must be emailed to:
              </p>
              <p className="flex items-center gap-2 mt-1 text-gray-800">
                <EnvelopeIcon className="w-5 h-5 text-gray-700" />
                support@buildupbootcamp.com
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-1 text-[13px] md:text-[14px] opacity-90">
                <li>Full name</li>
                <li>Registered mobile number</li>
                <li>Transaction/Payment ID</li>
                <li>Reason for refund</li>
              </ul>
              <p className="text-[13px] md:text-[14px] mt-2 opacity-90">
                The accounts team will review within 7 working days. Approved
                refunds go to the original payment method.
              </p>
            </div>

            {/* 6 */}
            <div>
              <h3 className="font-semibold text-[16px] md:text-[18px] text-gray-900">
                6. No Refund on Partial Attendance or Withdrawal
              </h3>
              <p className="text-[13px] md:text-[14px] mt-2 opacity-90">
                Once sessions begin or materials are accessed, no refund is
                applicable. Leaving mid-program or missing sessions does not
                qualify for a refund.
              </p>
            </div>

            {/* 7 */}
            <div>
              <h3 className="font-semibold text-[16px] md:text-[18px] text-gray-900">
                7. Disclaimer
              </h3>
              <p className="text-[13px] md:text-[14px] mt-2 opacity-90">
                Buildup Bootcamp may update this policy anytime without prior
                notice. Students should review it periodically.
              </p>
            </div>

            {/* 8 */}
            <div className="pt-8 border-t border-gray-300">
              <h3 className="font-semibold text-[16px] md:text-[18px] text-gray-900">
                8. Contact for Refund Assistance
              </h3>
              <p className="text-[13px] md:text-[14px] mt-2 opacity-90">
                For refund or policy-related queries, contact : support@buildupbootcamp.com
              </p>
              {/* <div className="mt-2 space-y-2 text-[14px] text-gray-800">
                <p className="flex items-center gap-2">
                  <EnvelopeIcon className="h-5 w-5 text-gray-700" />
                  support@buildupbootcamp.com
                </p>
                <p className="flex items-center gap-2">
                  <PhoneIcon className="h-5 w-5 text-orange-500" />
                  +91 8810767726
                </p>
              </div> */}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default ReturnPolicy;
