import React from 'react';
import { Type, Link, Image as ImageIcon, User, Shield, Hash } from 'lucide-react';

export default function GeneratorForm({ data, onChange }) {
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        onChange({
            ...data,
            [name]: type === 'checkbox' ? checked : value,
        });
    };

    const getCharColor = (current, min, max) => {
        if (current === 0) return 'text-slate-400';
        if (current < min) return 'text-amber-500';
        if (current > max) return 'text-red-500';
        return 'text-green-500';
    };

    return (
        <div className="space-y-5">
            {/* Title */}
            <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        Website Title <span className="text-red-500">*</span>
                    </label>
                    <span className={`text-xs font-semibold ${getCharColor(data.title.length, 30, 60)}`}>
                        {data.title.length} / 60
                    </span>
                </div>
                <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Type className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        name="title"
                        value={data.title}
                        onChange={handleChange}
                        placeholder="e.g. Free Meta Tag Generator - Boost SEO"
                        className="block w-full pl-10 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl leading-5 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-all"
                    />
                </div>
                <p className="mt-1 text-xs text-slate-500">Optimal length is 50-60 characters.</p>
            </div>

            {/* Description */}
            <div>
                <div className="flex justify-between items-center mb-1">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                        Meta Description <span className="text-red-500">*</span>
                    </label>
                    <span className={`text-xs font-semibold ${getCharColor(data.description.length, 120, 160)}`}>
                        {data.description.length} / 160
                    </span>
                </div>
                <textarea
                    name="description"
                    value={data.description}
                    onChange={handleChange}
                    rows={3}
                    placeholder="A brief, compelling description of your page content..."
                    className="block w-full p-3 border border-slate-300 dark:border-slate-600 rounded-xl leading-5 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 sm:text-sm transition-all resize-none"
                />
            </div>

            {/* Grid for two columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Keywords */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Focus Keywords
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Hash className="h-4 w-4 text-slate-400" />
                        </div>
                        <input
                            type="text"
                            name="keyword"
                            value={data.keyword}
                            onChange={handleChange}
                            placeholder="SEO, tools, meta"
                            className="block w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 sm:text-sm"
                        />
                    </div>
                </div>

                {/* Website URL */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Website URL
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Link className="h-4 w-4 text-slate-400" />
                        </div>
                        <input
                            type="url"
                            name="url"
                            value={data.url}
                            onChange={handleChange}
                            placeholder="https://example.com"
                            className="block w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 sm:text-sm"
                        />
                    </div>
                </div>

                {/* Author */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Author / Company
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <User className="h-4 w-4 text-slate-400" />
                        </div>
                        <input
                            type="text"
                            name="author"
                            value={data.author}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="block w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 sm:text-sm"
                        />
                    </div>
                </div>

                {/* Canonical URL */}
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        Canonical URL
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Link className="h-4 w-4 text-slate-400" />
                        </div>
                        <input
                            type="url"
                            name="canonical"
                            value={data.canonical}
                            onChange={handleChange}
                            placeholder="https://example.com"
                            className="block w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 sm:text-sm"
                        />
                    </div>
                </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-700 py-4">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-3 flex items-center">
                    <Shield className="w-4 h-4 mr-1 text-brand-500" />
                    Robots & Indexing
                </h3>
                <div className="flex items-center space-x-6">
                    <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                            type="checkbox"
                            name="robotsIndex"
                            checked={data.robotsIndex}
                            onChange={handleChange}
                            className="w-4 h-4 text-brand-500 border-slate-300 rounded focus:ring-brand-500"
                        />
                        <span className="text-sm text-slate-700 dark:text-slate-300">Allow Indexing</span>
                    </label>
                    <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                            type="checkbox"
                            name="robotsFollow"
                            checked={data.robotsFollow}
                            onChange={handleChange}
                            className="w-4 h-4 text-brand-500 border-slate-300 rounded focus:ring-brand-500"
                        />
                        <span className="text-sm text-slate-700 dark:text-slate-300">Follow Links</span>
                    </label>
                </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-700 pt-4">
                <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-3">Social Media Tags</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Open Graph Image URL
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <ImageIcon className="h-4 w-4 text-slate-400" />
                            </div>
                            <input
                                type="url"
                                name="ogImage"
                                value={data.ogImage}
                                onChange={handleChange}
                                placeholder="https://example.com/image.jpg"
                                className="block w-full pl-9 pr-3 py-2 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 sm:text-sm"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                            Twitter Card Type
                        </label>
                        <select
                            name="twitterCard"
                            value={data.twitterCard}
                            onChange={handleChange}
                            className="block w-full pl-3 pr-10 py-2 border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500 sm:text-sm appearance-none"
                        >
                            <option value="summary">Summary</option>
                            <option value="summary_large_image">Summary Large Image</option>
                            <option value="app">App</option>
                            <option value="player">Player</option>
                        </select>
                    </div>
                </div>
            </div>
        </div>
    );
}
