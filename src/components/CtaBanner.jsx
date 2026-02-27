import React from 'react';
import { ArrowRight, Rocket } from 'lucide-react';

export default function CtaBanner() {
    return (
        <section className="py-20 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-brand-600 to-indigo-700 shadow-xl">
                    {/* Decorative elements */}
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
                    <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>

                    <div className="relative px-6 py-12 md:py-16 md:px-12 flex flex-col md:flex-row items-center justify-between text-center md:text-left">
                        <div className="mb-8 md:mb-0 max-w-2xl">
                            <div className="inline-flex items-center space-x-2 bg-white/20 text-white backdrop-blur-md px-3 py-1 rounded-full text-sm font-medium mb-6">
                                <Rocket className="w-4 h-4" />
                                <span>Take it to the next level</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
                                Need Full SEO Optimization?
                            </h2>
                            <p className="text-brand-100 text-lg md:text-xl">
                                Meta tags are just the beginning. Our professional SEO services can audit, optimize, and rank your website to drive massive organic growth.
                            </p>
                        </div>

                        <div className="flex-shrink-0">
                            <button className="group flex items-center justify-center space-x-2 bg-white text-indigo-700 font-bold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl hover:bg-slate-50 transition-all duration-300 transform hover:-translate-y-1">
                                <span>Get Professional SEO Service</span>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
