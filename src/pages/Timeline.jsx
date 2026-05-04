import { useState, useEffect } from 'react';
import Footer from '../components/Footer';

function Timeline() {
  const [interactions, setInteractions] = useState([]);
  const [filterType, setFilterType] = useState('All');

  useEffect(() => {
    const stored = localStorage.getItem('interactions');
    if (stored) {
      setInteractions(JSON.parse(stored));
    }
  }, []);

  const getImage = (type) => {
    switch(type) {
      case 'Call': return "/images/call.png";
      case 'Text': return "/images/text.png";
      case 'Video': return "/images/video.png";
      default: return "/images/call.png";
    }
  };

  const formatDate = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  let filtered = [...interactions];
  if (filterType !== 'All') {
    filtered = filtered.filter(item => item.type === filterType);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <div className="flex-grow max-w-7xl mx-auto px-8 py-12 w-full">
        <h1 className="text-5xl font-bold text-gray-900 mb-10">Timeline</h1>

        {/* Filter Section - Updated to match screenshot */}
        <div className="mb-10 flex items-center gap-4">
          <span className="text-gray-600 font-medium text-lg">Filter timeline</span>
          
          <div className="relative w-72">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full bg-white border border-gray-200 text-gray-700 rounded-2xl px-5 py-3 
                         appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500 
                         focus:border-emerald-500 cursor-pointer shadow-sm"
            >
              <option value="All">All</option>
              <option value="Call">Call</option>
              <option value="Text">Text</option>
              <option value="Video">Video</option>
            </select>

            {/* Custom Dropdown Arrow */}
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Interactions List */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-gray-100 shadow-md">
            <p className="text-gray-500 text-xl">No interactions match the filter.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filtered.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl p-8 border border-gray-100 shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-start gap-6">
                  <div className="w-20 h-20 bg-white border border-gray-200 rounded-2xl flex items-center justify-center shadow-md">
                    <img src={getImage(item.type)} alt={item.type} className="w-12 h-12 object-contain" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-base text-gray-500">{formatDate(item.date)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default Timeline;