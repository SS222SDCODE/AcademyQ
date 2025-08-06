import React, { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
  {
    question: "What is this platform about?",
    answer:
      "We provide practical, hands-on learning through real-world projects and expert instructors.",
  },
  {
    question: "Are the courses beginner-friendly?",
    answer:
      "Absolutely. We have courses suitable for beginners, intermediates, and advanced learners.",
  },
  {
    question: "Do I get a certificate after completing a course?",
    answer:
      "Yes, you’ll receive a certificate of completion after finishing any course on our platform.",
  },
  {
    question: "Is there any free learning material?",
    answer:
      "Yes, we offer free resources and trial lessons so you can explore before committing.",
  },
];

const Pricing = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      className="bg-[#2a2a2d] text-white py-16 px-4 sm:px-8 lg:px-24"
      id="faq"
    >
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
        ❓ Frequently Asked Questions
      </h2>

      <div className="max-w-3xl mx-auto space-y-6">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-[#1c1c1e] rounded-lg p-5 shadow-md transition-all duration-300"
          >
            <div
              className="flex items-center justify-between cursor-pointer"
              onClick={() => toggleFAQ(index)}
            >
              <h3 className="text-lg font-semibold">{faq.question}</h3>
              {openIndex === index ? (
                <FaChevronUp className="text-gray-400" />
              ) : (
                <FaChevronDown className="text-gray-400" />
              )}
            </div>
            {openIndex === index && (
              <p className="mt-3 text-gray-300 text-sm">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Pricing;
