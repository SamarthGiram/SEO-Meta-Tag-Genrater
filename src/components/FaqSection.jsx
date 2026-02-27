import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function FaqSection() {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "What is the ideal meta title length?",
            answer: "The ideal meta title length is between 50 and 60 characters. Search engines like Google typically display the first 50-60 characters of a title tag. If you keep your titles under 60 characters, you can expect about 90% of your titles to display properly without being truncated. It's best to place your primary keywords near the beginning of the title to ensure they are seen."
        },
        {
            question: "How long should a meta description be?",
            answer: "A meta description should generally be between 120 and 160 characters long. While search engines can technically show longer descriptions, they truncate them in the Search Engine Results Pages (SERPs) around 155-160 characters on desktop, and around 120 characters on mobile. Keeping it within this range ensures your entire message is visible and encourages higher click-through rates."
        },
        {
            question: "Do meta keywords still matter?",
            answer: "No, the meta keywords tag is no longer used by major search engines like Google and Bing for search ranking purposes. They were heavily abused with keyword stuffing in the late 90s and early 2000s, leading search engines to completely devalue them. Instead of focusing on the meta keywords tag, you should focus on naturally incorporating keywords into your page content, title tags, and meta descriptions."
        },
        {
            question: "What is a canonical tag?",
            answer: "A canonical tag (rel=\"canonical\") is a snippet of HTML code that helps define the \"master\" or primary version of a page for search engines. It is used to prevent duplicate content issues when multiple URLs have identical or very similar content. By specifying the canonical URL, you tell search engines which version they should index and rank, consolidating the page's SEO value."
        }
    ];

    return (
        <section className="py-16 px-4 bg-slate-50 dark:bg-slate-900/50 transition-colors duration-300">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center p-3 bg-brand-100 dark:bg-brand-900/30 rounded-2xl text-brand-600 dark:text-brand-400 mb-4">
                        <HelpCircle className="w-8 h-8" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400">
                        Everything you need to know about meta tags and SEO best practices.
                    </p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`bg-white dark:bg-slate-800 border ${openIndex === index ? 'border-brand-500 shadow-md' : 'border-slate-200 dark:border-slate-700 shadow-sm'} rounded-xl overflow-hidden transition-all duration-300`}
                        >
                            <button
                                className="w-full px-6 py-4 flex items-center justify-between focus:outline-none"
                                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                            >
                                <span className="font-semibold text-left text-slate-900 dark:text-white pr-4">
                                    {faq.question}
                                </span>
                                {openIndex === index ? (
                                    <ChevronUp className="w-5 h-5 text-brand-500 flex-shrink-0" />
                                ) : (
                                    <ChevronDown className="w-5 h-5 text-slate-400 dark:text-slate-500 flex-shrink-0" />
                                )}
                            </button>

                            <div
                                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
                                    {faq.answer}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
