import React from "react";

const Faq = () => {
  const faqs = [
    {
      question: "What is BuildUp Bootcamp?",
      answer:
        "BuildUp Bootcamp is a pre-employment corporate training program designed to prepare students for real-world projects, teamwork, and corporate exposure.",
    },
    {
      question: "Who can enroll in the program?",
      answer:
        "The program is open to fresh graduates and students from B.Tech (CS), BCA, and MCA backgrounds. Participants must have their own laptop.",
    },
    {
      question: "Is there a placement guarantee?",
      answer:
        "No, the program prepares participants for employment but does not guarantee any job placement or internship.",
    },
    {
      question: "Can I switch between online and offline batches?",
      answer:
        "No, participants may choose only one mode at the time of enrollment. Switching between modes is not permitted once the program starts.",
    },
    {
      question: "What is the refund policy?",
      answer:
        "All program enrollments are non-refundable and non-transferable once payment is made. Only in rare cases of duplicate payment, refunds may be considered.",
    },
    {
      question: "How do I contact support?",
      answer:
        "You can contact BuildUp Bootcamp via email at admin@buildupbootcamp.com or call +91 8810767726.",
    },
  ];

  return (
    <main className="bg-gray-50 min-h-screen py-6">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white shadow-sm rounded-lg p-8">
        <header className="mb-6 text-center">
        {/* Heading */}
        <h1 className="font-poppins text-center text-black font-bold 
            text-[24px] leading-[40px] md:font-semibold 
            md:text-[54px] md:leading-[130%] mb-8 md:mb-12">
          Frequently Asked Questions
        </h1>
        {/* <p className="text-center text-sm text-gray-500 mb-8">
          Effective Date: 15/10/2025
        </p> */}

        {/* Divider */}
        {/* <div className="h-[2px] w-20 bg-orange-600 mx-auto mb-10"></div> */}

        {/* FAQ List */}
        <div className="space-y-8">
          {faqs.map((faq, index) => (
            <div key={index} className="text-justify leading-relaxed">
              <h2 className="whitespace-pre-line font-semibold leading-snug tracking-tight
                    text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] text-gray-900">
                {index + 1}. {faq.question}
              </h2>
              <p className="text-[12px] sm:text-[13px] md:text-[14px] lg:text-[15px] leading-tight mt-2 opacity-90">{faq.answer}</p>
            </div>
          ))}
        </div>

        {/* Footer Contact */}
        <div className="mt-5 text-sm text-gray-700">
            <p className=" text-start">
              BuildUp Bootcamp | Lucknow, Uttar Pradesh, India <br />
              {/* 📧{" "}
              <a
                href="mailto:admin@buildupbootcamp.com"
                className="text-blue-600 hover:underline"
              >
                admin@buildupbootcamp.com
              </a>{""}
              <p>
              🌐{" "}
              <a
                href="https://www.buildupbootcamp.com"
                className="text-blue-600 hover:underline"
              >
                www.buildupbootcamp.com
              </a>
              </p> */}
            </p>
          </div>
        </header>
      </div>
      </div>
    </main>
  );
};

export default Faq;
