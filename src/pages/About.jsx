import React from 'react';
const About = () => {
  return (
    <main className="max-w-4xl mx-auto px-6 py-12 text-center">
      {/* Page Title */}
      <h1 className="text-4xl font-bold mb-6">About Our Blog</h1>

      <p className="text-gray-700 text-lg mb-6 leading-relaxed">
        Welcome to <span className="font-semibold">Hayat's Blog</span> — a space dedicated to sharing insights, tips, and stories 
        about <em>productivity</em>, <em>lifestyle</em>, and <em>technology</em>. Our goal is to inspire you to learn, grow, and 
        embrace new ideas every day.
      </p>

      {/* Tag Section */}
      <div className="flex flex-wrap justify-center gap-3 mt-6">
        <span className="px-4 py-2 bg-black text-white rounded-full text-sm cursor-default select-none">Productivity</span>
        <span className="px-4 py-2 bg-gray-800 text-white rounded-full text-sm cursor-default select-none">Lifestyle</span>
        <span className="px-4 py-2 bg-gray-700 text-white rounded-full text-sm cursor-default select-none">Technology</span>
        <span className="px-4 py-2 bg-gray-600 text-white rounded-full text-sm cursor-default select-none">Self-Improvement</span>
        <span className="px-4 py-2 bg-gray-500 text-white rounded-full text-sm cursor-default select-none">Tips & Guides</span>
      </div>

      {/* Extra Info */}
      <p className="text-gray-600 mt-10 max-w-xl mx-auto leading-relaxed">
        We believe that knowledge grows when shared. Dive into our latest posts to fuel your journey toward greater productivity, healthier habits, and deeper tech understanding.
      </p>

      {/* Optional Author Credit */}
      <p className="text-gray-400 mt-8 italic text-sm">— Written and curated by Hayat Jemal</p>
    </main>
  );
};

export default About;
