'use client';
import { useState, useEffect } from 'react';
import { Plus, Minus } from 'lucide-react';

export default function CryptoFAQ() {
  const [faqData, setFaqData] = useState([]);
  const [openItems, setOpenItems] = useState(new Set([0])); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFAQData();
  }, []);

  const fetchFAQData = async () => {
    try {
      const response = await fetch('https://mocki.io/v1/94cb45d3-da0b-4d55-b874-0afbf87f3fd3');
      if (!response.ok) {
        throw new Error('Failed to fetch FAQ data');
      }
      const data = await response.json();
      setFaqData(data.faq);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const toggleItem = (index) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index);
    } else {
      newOpenItems.add(index);
    }
    setOpenItems(newOpenItems);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#E4E4E42E] flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#E4E4E42E] flex items-center justify-center">
        <div className="text-white text-center">
          <h2 className="text-2xl font-bold mb-2">Error Loading FAQ</h2>
          <p className="text-slate-300">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#091C23] to-[#091C23] py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6 tracking-tight">
            Most Trusted Cryptocurrency Platform
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Nec faucibus ut mauris iaculis tristique dolor aliquam.
            Euismod arcu arcu aliquet laoreet blandit. Nam velit
            euismod egestas in. Sed purus.
          </p>
        </div>

        <div className="bg-[#E4E4E42E] backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-slate-600/20">
          <div className="space-y-4">
            {faqData.map((item, index) => (
              <div
                key={index}
                className="border border-slate-600/30 rounded-2xl overflow-hidden transition-all duration-300 hover:border-slate-500/50"
              >
                <button
                  onClick={() => toggleItem(index)}
                  className="w-full px-6 py-5 text-left bg-slate-600/20 hover:bg-slate-600/30 transition-colors duration-200 flex items-center gap-4 group"
                >
                  <div className="flex-shrink-0">
                    {openItems.has(index) ? (
                      <Minus className="w-6 h-6 text-slate-400 group-hover:text-blue-200 transition-colors duration-200" />
                    ) : (
                      <Plus className="w-6 h-6 text-slate-400 group-hover:text-blue-200 transition-colors duration-200" />
                    )}
                  </div>
                  <span className="text-lg font-semibold text-white group-hover:text-blue-200 transition-colors duration-200">
                    {item.question}
                  </span>
                </button>
                
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openItems.has(index) 
                      ? 'max-h-96 opacity-100' 
                      : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 py-5 bg-slate-800/40 border-t border-slate-600/20">
                    <p className="text-slate-300 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-400 text-sm">
            Still have questions? Contact our support team for personalized assistance.
          </p>
        </div>
      </div>
    </div>
  );
}