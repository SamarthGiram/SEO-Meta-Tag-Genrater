import { useState, useEffect } from 'react';
import { Moon, Sun, Search, Code, LayoutTemplate } from 'lucide-react';
import GeneratorForm from './components/GeneratorForm';
import LivePreview from './components/LivePreview';
import CodeOutput from './components/CodeOutput';
import SeoArticle from './components/SeoArticle';
import FaqSection from './components/FaqSection';
import CtaBanner from './components/CtaBanner';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [metaData, setMetaData] = useState({
    title: '',
    description: '',
    keyword: '',
    url: '',
    author: '',
    robotsIndex: true,
    robotsFollow: true,
    canonical: '',
    ogImage: '',
    twitterCard: 'summary_large_image',
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/70 dark:bg-slate-900/80 backdrop-blur-lg border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-brand-500 p-2 rounded-xl text-white">
              <Search className="h-5 w-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">GenCreation</span>
          </div>
          <nav className="flex items-center space-x-6">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-brand-50 to-white dark:from-brand-900/20 dark:to-slate-900 py-12 md:py-20 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Free SEO Meta Tag Generator
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Boost your website visibility and click-through rates. Generate perfectly optimized title tags, meta descriptions, and social media cards instantly.
            </p>
          </div>
        </section>

        {/* Builder Section */}
        <section className="py-8 px-4 max-w-7xl mx-auto -mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Input Form */}
            <div className="lg:col-span-5 space-y-6">
              <div className="glass-card p-6">
                <div className="flex items-center space-x-2 mb-6">
                  <LayoutTemplate className="h-5 w-5 text-brand-500" />
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Meta Settings</h2>
                </div>
                <GeneratorForm data={metaData} onChange={setMetaData} />
              </div>
            </div>

            {/* Right Column: Previews & Code Output */}
            <div className="lg:col-span-7 space-y-6">
              <div className="glass-card p-6">
                <div className="flex items-center space-x-2 mb-6">
                  <Search className="h-5 w-5 text-blue-500" />
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Live Previews</h2>
                </div>
                <LivePreview data={metaData} />
              </div>

              <div className="glass-card p-6">
                <div className="flex items-center space-x-2 mb-6">
                  <Code className="h-5 w-5 text-brand-500" />
                  <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Generated Code</h2>
                </div>
                <CodeOutput data={metaData} />
              </div>
            </div>
          </div>
        </section>

        {/* Content Layers */}
        <SeoArticle />
        <FaqSection />
        <CtaBanner />
      </main>

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 mt-12 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="bg-brand-500 p-1.5 rounded-lg text-white">
              <Search className="h-4 w-4" />
            </div>
            <span className="font-bold text-lg text-slate-900 dark:text-white">GenCreation</span>
          </div>
          <p className="text-slate-500 dark:text-slate-400">
            Professional SEO tools for modern creators.
          </p>
          <p className="text-slate-400 dark:text-slate-500 text-sm mt-8">
            © {new Date().getFullYear()} GenCreation. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
