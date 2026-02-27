import React, { useState } from 'react';
import { Globe, Facebook, Twitter, Link as LinkIcon, Image as ImageIcon } from 'lucide-react';

export default function LivePreview({ data }) {
    const [activeTab, setActiveTab] = useState('google');

    const defaultTitle = 'Your Optimized Page Title Here - GenCreation';
    const defaultDesc = 'This is how your meta description will look in search engines. Keep it under 160 characters, include focus keywords, and provide a compelling call to action.';
    const defaultUrl = 'https://example.com';
    const displayTitle = data.title || defaultTitle;
    const displayDesc = data.description || defaultDesc;
    const displayUrl = data.url || defaultUrl;
    const domain = displayUrl.replace(/^https?:\/\//, '').split('/')[0] || 'example.com';

    const formatUrlForGoogle = (url) => {
        try {
            const parsed = new URL(url);
            return parsed.origin + ' › ' + parsed.pathname.split('/').filter(Boolean).join(' › ');
        } catch {
            return url.replace(/^https?:\/\//, '').replace(/\//g, ' › ');
        }
    };

    return (
        <div>
            {/* Tabs */}
            <div className="flex p-1 space-x-1 bg-slate-100 dark:bg-slate-800/50 rounded-xl mb-6">
                <button
                    onClick={() => setActiveTab('google')}
                    className={`flex-1 flex items-center justify-center space-x-2 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'google'
                        ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
                        }`}
                >
                    <Globe className="w-4 h-4" />
                    <span>Google</span>
                </button>
                <button
                    onClick={() => setActiveTab('facebook')}
                    className={`flex-1 flex items-center justify-center space-x-2 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'facebook'
                        ? 'bg-white dark:bg-slate-700 text-[#1877F2] shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
                        }`}
                >
                    <Facebook className="w-4 h-4" />
                    <span>Facebook</span>
                </button>
                <button
                    onClick={() => setActiveTab('twitter')}
                    className={`flex-1 flex items-center justify-center space-x-2 py-2 text-sm font-medium rounded-lg transition-all ${activeTab === 'twitter'
                        ? 'bg-white dark:bg-slate-700 text-[#1DA1F2] shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
                        }`}
                >
                    <Twitter className="w-4 h-4" />
                    <span>Twitter</span>
                </button>
            </div>

            {/* Previews */}
            <div className="min-h-[280px] flex items-start">
                {activeTab === 'google' && (
                    <div className="w-full bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm font-sans">
                        <div className="flex items-center space-x-3 mb-2">
                            <div className="w-7 h-7 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-500 overflow-hidden">
                                <Globe className="w-4 h-4" />
                            </div>
                            <div>
                                <div className="text-sm font-normal text-slate-800 dark:text-slate-200 truncate max-w-sm">{domain}</div>
                                <div className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-sm">{formatUrlForGoogle(displayUrl)}</div>
                            </div>
                        </div>
                        <h3 className="text-[20px] text-[#1a0dab] dark:text-[#8ab4f8] hover:underline cursor-pointer mb-1 block truncate">
                            {displayTitle}
                        </h3>
                        <p className="text-sm text-[#4d5156] dark:text-[#bdc1c6] line-clamp-2 leading-snug">
                            {displayDesc}
                        </p>
                    </div>
                )}

                {activeTab === 'facebook' && (
                    <div className="w-full max-w-[500px] mx-auto bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden shadow-sm">
                        <div className="w-full aspect-[1.91/1] bg-slate-200 dark:bg-slate-700 border-b border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center text-slate-400 relative">
                            {data.ogImage ? (
                                <img src={data.ogImage} alt="OG" className="w-full h-full object-cover" />
                            ) : (
                                <>
                                    <ImageIcon className="w-12 h-12 mb-2 opacity-50" />
                                    <span className="text-sm font-medium">1200 x 630px recommended</span>
                                </>
                            )}
                        </div>
                        <div className="p-3 bg-[#f2f3f5] dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
                            <div className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide truncate mb-1">
                                {domain}
                            </div>
                            <h3 className="font-semibold text-slate-900 dark:text-slate-200 text-base leading-tight truncate mb-1">
                                {displayTitle}
                            </h3>
                            <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-1">
                                {displayDesc}
                            </p>
                        </div>
                    </div>
                )}

                {activeTab === 'twitter' && (
                    <div className="w-full max-w-[500px] mx-auto overflow-hidden border border-slate-300 dark:border-slate-600 rounded-2xl cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                        {data.twitterCard === 'summary_large_image' ? (
                            <>
                                <div className="w-full aspect-[1.91/1] bg-slate-200 dark:bg-slate-700 border-b border-slate-300 dark:border-slate-600 flex items-center justify-center text-slate-400 overflow-hidden">
                                    {data.ogImage ? (
                                        <img src={data.ogImage} alt="Twitter Card" className="w-full h-full object-cover" />
                                    ) : (
                                        <ImageIcon className="w-10 h-10 opacity-50" />
                                    )}
                                </div>
                                <div className="p-3 bg-white dark:bg-slate-800">
                                    <div className="text-sm text-slate-500 dark:text-slate-400 mb-0.5">{domain}</div>
                                    <h3 className="font-medium text-slate-900 dark:text-slate-100 text-base truncate mb-1">
                                        {displayTitle}
                                    </h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                                        {displayDesc}
                                    </p>
                                </div>
                            </>
                        ) : (
                            <div className="flex bg-white dark:bg-slate-800 h-32">
                                <div className="w-32 h-32 flex-shrink-0 bg-slate-200 dark:bg-slate-700 border-r border-slate-300 dark:border-slate-600 flex items-center justify-center text-slate-400">
                                    {data.ogImage ? (
                                        <img src={data.ogImage} alt="Twitter Card" className="w-full h-full object-cover" />
                                    ) : (
                                        <ImageIcon className="w-8 h-8 opacity-50" />
                                    )}
                                </div>
                                <div className="p-3 flex-1 min-w-0 flex flex-col justify-center">
                                    <h3 className="font-medium text-slate-900 dark:text-slate-100 text-base truncate mb-1">
                                        {displayTitle}
                                    </h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-1">
                                        {displayDesc}
                                    </p>
                                    <div className="text-sm text-slate-500 dark:text-slate-400 flex items-center">
                                        <LinkIcon className="w-3 h-3 mr-1" />
                                        {domain}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
