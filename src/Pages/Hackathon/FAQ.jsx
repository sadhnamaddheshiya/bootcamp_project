import React, { useState } from 'react';

// Icon for the toggle state
const ChevronDownIcon = ({ isOpen }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={`h-6 w-6 text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-purple-600' : 'rotate-0'}`}
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path
      fillRule="evenodd"
      d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
      clipRule="evenodd"
    />
  </svg>
);


// Data for the FAQ items
const faqData = [
  {
    question: "Who can participate?",
    answer: "Anyone passionate about technology! Students, professionals, designers, and developers are all welcome.",
  },
  {
    question: "Do I need a team?",
    answer: "Teams of 2-4 are recommended, but solo participants are welcome. We'll help you find teammates at the event.",
  },
  {
    question: "What should I bring?",
    answer: "Bring your laptop, charger, and enthusiasm! We'll provide food, drinks, and a great workspace.",
  },
  {
    question: "Is there a participation fee?",
    answer: "No! BuildUp Bootcamp Hackathon is completely free to participate.",
  },
];

const FAQ = () => {
  // State to track which FAQ item is currently open
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const headingGradient = 'bg-gradient-to-r from-[#612B8D] to-[#FA6708]';

  return (
    // Replaced fixed width with w-full and added responsive padding
    <section id="faq" className="w-full bg-gray-50  px-2 md:px-2 lg:px-4 xl:px-[135px]">
      <div className="max-w-[1440px] w-[95%] md:w-[90%] xl:w-full mx-auto mb-8 py-6 xl:py-16">
        
        {/* Section Title with responsive text size */}
        <div className="text-center mb-8 lg:mb-16">
          <h2 className={`mt-8 text-center text-4xl leading-[42px] md:text-5xl xl:text-[54px] xl:leading-[48px] font-semibold bg-clip-text text-transparent ${headingGradient}`}>
            Frequently Asked Questions
          </h2>
        </div>

        {/* FAQ Accordion Grid - Stacks on mobile, 2 columns on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mx-auto">
          {faqData.map((faq, index) => (
            <div 
              key={index} 
              className={`rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 ${openIndex === index ? 'shadow-xl border-purple-200' : 'hover:shadow-lg'}`}
            >
              
              {/* Question/Button */}
              <button
                className="flex justify-between items-center w-full p-6 text-left"
                onClick={() => toggleAccordion(index)}
                aria-expanded={openIndex === index}
                aria-controls={`faq-content-${index}`}
              >
                {/* Responsive text for the question */}
                <span className="text-base md:text-base lg:text-base xl:text-[24px] xl:leading-[26px] font-medium text-gray-700">
                  {faq.question}
                </span>
                <ChevronDownIcon isOpen={openIndex === index} />
              </button>

              {/* Answer/Content */}
              <div
                id={`faq-content-${index}`}
                role="region"
                className={`overflow-hidden transition-[max-height] duration-500 ease-in-out ${openIndex === index ? 'max-h-96' : 'max-h-0'}`}
              >
                <div className="px-6 pb-6 pt-0">
                    {/* Responsive text for the answer */}
                    <p className="text-sm md:text-sm lg:text-base xl:text-[18px] xl:leading-[26px] text-gray-500">
                        {faq.answer}
                    </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default FAQ;