import React, { useState } from 'react';
import { Copy, Check, Download } from 'lucide-react';

export default function CodeOutput({ data }) {
    const [copied, setCopied] = useState(false);

    const generateCode = () => {
        let code = `<!-- Primary Meta Tags -->\n`;
        if (data.title) code += `<title>${data.title}</title>\n<meta name="title" content="${data.title}">\n`;
        if (data.description) code += `<meta name="description" content="${data.description}">\n`;
        if (data.keyword) code += `<meta name="keywords" content="${data.keyword}">\n`;
        if (data.author) code += `<meta name="author" content="${data.author}">\n`;

        // Robots
        const index = data.robotsIndex ? 'index' : 'noindex';
        const follow = data.robotsFollow ? 'follow' : 'nofollow';
        code += `<meta name="robots" content="${index}, ${follow}">\n`;
        if (data.canonical) code += `<link rel="canonical" href="${data.canonical}">\n`;

        // Open Graph / Facebook
        code += `\n<!-- Open Graph / Facebook -->\n`;
        code += `<meta property="og:type" content="website">\n`;
        if (data.url) code += `<meta property="og:url" content="${data.url}">\n`;
        if (data.title) code += `<meta property="og:title" content="${data.title}">\n`;
        if (data.description) code += `<meta property="og:description" content="${data.description}">\n`;
        if (data.ogImage) code += `<meta property="og:image" content="${data.ogImage}">\n`;

        // Twitter
        code += `\n<!-- Twitter -->\n`;
        code += `<meta property="twitter:card" content="${data.twitterCard}">\n`;
        if (data.url) code += `<meta property="twitter:url" content="${data.url}">\n`;
        if (data.title) code += `<meta property="twitter:title" content="${data.title}">\n`;
        if (data.description) code += `<meta property="twitter:description" content="${data.description}">\n`;
        if (data.ogImage) code += `<meta property="twitter:image" content="${data.ogImage}">\n`;

        return code;
    };

    const codeString = generateCode();

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(codeString);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy text', err);
        }
    };

    const handleDownload = () => {
        const blob = new Blob([codeString], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'meta-tags.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="relative">
            <div className="bg-slate-900 rounded-xl overflow-hidden font-mono text-sm shadow-inner mt-2 border border-slate-800">
                {/* Header with actions */}
                <div className="flex justify-between items-center bg-slate-800 px-4 py-2 border-b border-slate-700">
                    <div className="flex space-x-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <div className="flex space-x-2">
                        <button
                            onClick={handleCopy}
                            className="flex items-center space-x-1 text-xs text-slate-300 hover:text-white bg-slate-700 hover:bg-slate-600 px-2 py-1 rounded transition-colors"
                        >
                            {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                            <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                        </button>
                        <button
                            onClick={handleDownload}
                            className="flex items-center space-x-1 text-xs text-slate-300 hover:text-white bg-slate-700 hover:bg-slate-600 px-2 py-1 rounded transition-colors"
                        >
                            <Download className="w-3 h-3" />
                            <span>Download</span>
                        </button>
                    </div>
                </div>
                {/* Code View */}
                <div className="p-4 overflow-x-auto text-slate-300 text-xs leading-relaxed max-h-80 overflow-y-auto custom-scrollbar">
                    <pre>
                        <code>{codeString}</code>
                    </pre>
                </div>
            </div>
        </div>
    );
}
