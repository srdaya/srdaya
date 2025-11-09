import React, { useState } from 'react';

export default function BiodataPortfolio() {
  const [showToast, setShowToast] = useState(false);

  // Portfolio items (minimal text-based)
  const portfolioItems = [
    { id: 1, title: 'E-commerce Platform', tech: 'React, Node.js, Tailwind' },
    { id: 2, title: 'Motion Graphics Reel', tech: 'After Effects, Figma' },
    { id: 3, title: 'Brand Identity Web', tech: 'HTML, CSS, Animation' },
    { id: 4, title: 'Mobile App UI', tech: 'Figma, UI/UX Design' },
    { id: 5, title: 'Portfolio Site', tech: 'Next.js, Tailwind CSS' },
  ];

  const skills = [
    'Full-stack Web Development',
    'UI/UX Design',
    'Visual Design',
    'Animation',
    'React/Node',
    'HTML/CSS',
    'Tailwind CSS',
    'Figma',
    'After Effects'
  ];

  const handleDownloadPDF = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    // In production, trigger actual PDF download
    console.log('PDF download triggered');
  };

  return (
    <div className="min-h-screen bg-[#F7F7F6] text-[#0F1724] font-['Inter',sans-serif]">
      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-8 right-8 bg-teal-500 text-white px-6 py-3 rounded-lg shadow-lg z-50">
          Biodata downloaded successfully!
        </div>
      )}

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Profile Initial */}
          <div className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-6 rounded-full bg-teal-500 flex items-center justify-center text-white text-4xl md:text-5xl font-bold shadow-lg">
            DK
          </div>

          {/* Hero Content */}
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Dayanand Kumar</h1>
          <p className="text-lg md:text-xl text-teal-500 font-semibold mb-4">
            Full-stack web dev • UI/UX • Motion visuals
          </p>
          <p className="text-base md:text-lg text-gray-500 italic">
            "Calm mind. Clean code. Clear vision."
          </p>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="bg-white py-8 shadow-sm">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="text-center p-4 rounded-lg hover:bg-gray-50 transition-colors">
                <p className="text-sm text-gray-500 mb-1">Date of Birth</p>
                <p className="font-semibold">01 April 1999 (Age 26)</p>
              </div>
              <div className="text-center p-4 rounded-lg hover:bg-gray-50 transition-colors">
                <p className="text-sm text-gray-500 mb-1">Height</p>
                <p className="font-semibold">5'8"</p>
              </div>
              <div className="text-center p-4 rounded-lg hover:bg-gray-50 transition-colors">
                <p className="text-sm text-gray-500 mb-1">Languages</p>
                <p className="font-semibold">English, Hindi</p>
              </div>
              <div className="text-center p-4 rounded-lg hover:bg-gray-50 transition-colors">
                <p className="text-sm text-gray-500 mb-1">Location</p>
                <p className="font-semibold">Daulatpur, Jamui</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="container mx-auto px-6 py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 hover:shadow-xl transition-shadow">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-teal-500">Education</h2>
            <div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">B.A. (Honours) in English</h3>
              <p className="text-gray-700">Tilka Manjhi Bhagalpur University (TMBU)</p>
            </div>
          </div>
        </div>
      </section>

      {/* Background & Journey */}
      <section className="container mx-auto px-6 py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-teal-500">My Journey</h2>
          <div className="space-y-6">
            <p className="text-gray-700 leading-relaxed text-base md:text-lg">
              Started with a love for creativity, picked up coding on my own, and turned it into a career. 
              Skills speak louder than certificates.
            </p>
            <p className="text-gray-700 leading-relaxed text-base md:text-lg">
              I worked in Kolkata for a year to learn the ropes, then went independent — building clients, 
              projects, and a brand from scratch.
            </p>
            <p className="text-gray-700 leading-relaxed text-base md:text-lg">
              I build digital products that look good and work even better; a mix of logic, design and storytelling.
            </p>
          </div>
        </div>
      </section>

      {/* Professional Story */}
      <section className="container mx-auto px-6 py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-teal-500">Professional Expertise</h2>

          {/* Skills Section */}
          <div className="mb-12">
            <h3 className="font-semibold mb-6 text-xl text-gray-900">Core Competencies</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <span 
                  key={index}
                  className="px-5 py-2.5 bg-gray-100 text-gray-800 rounded-full text-sm font-medium hover:bg-teal-500 hover:text-white transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Portfolio Section */}
          <div>
            <h3 className="font-semibold mb-6 text-xl text-gray-900">Notable Projects</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {portfolioItems.map((item) => (
                <div 
                  key={item.id}
                  className="p-5 bg-white rounded-lg hover:bg-teal-50 hover:shadow-md transition-all border border-gray-200"
                >
                  <h4 className="font-semibold text-base mb-2 text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.tech}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Family */}
      <section className="container mx-auto px-6 py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 hover:shadow-xl transition-shadow">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-teal-500">Family</h2>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Father</p>
                <p className="font-semibold text-lg">Mr. Gyandev Pandit</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Mother</p>
                <p className="font-semibold text-lg">Mrs. Sulekha Devi</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Family Type</p>
                <p className="font-semibold">Nuclear</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Values</p>
                <p className="font-semibold">Moderate</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Me */}
      <section className="container mx-auto px-6 py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-8 text-teal-500">About Me</h2>
          <div className="text-gray-700 leading-relaxed space-y-4 text-base md:text-lg">
            <p>
              I'm someone who believes in keeping things simple — in life and in work. I enjoy what I do and I do it well. 
              I've built my own path, one project at a time, without shortcuts.
            </p>
            <p>
              I like creative stuff, deep conversations, long drives, and chilled weekends. I value calm energy, real people, 
              and good intentions.
            </p>
            <p>
              I don't take myself too seriously, but I take my goals seriously. Grounded, independent, always improving.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container mx-auto px-6 py-16 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-10 hover:shadow-xl transition-shadow">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-teal-500">Contact</h2>
            
            {/* Contact Info */}
            <div className="grid sm:grid-cols-2 gap-6">
              <a 
                href="tel:+919570331794"
                className="p-6 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200"
              >
                <p className="text-sm text-gray-500 mb-1">Phone</p>
                <p className="font-semibold text-lg">9570331794</p>
              </a>
              
              <a 
                href="mailto:srdaya@outlook.com"
                className="p-6 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200"
              >
                <p className="text-sm text-gray-500 mb-1">Email</p>
                <p className="font-semibold text-lg">srdaya@outlook.com</p>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <p className="text-sm">
              © 2025 Dayanand Kumar — Daulatpur, Jamui
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <button 
                onClick={handleDownloadPDF}
                className="text-teal-400 hover:underline"
              >
                Download PDF
              </button>
              <span className="text-gray-500">•</span>
              <span className="text-gray-400">Shared only on request</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Print Styles */}
      <style>{`
        @media print {
          body {
            background: white;
          }
          
          button {
            display: none;
          }

          section {
            page-break-inside: avoid;
            padding: 1rem 0 !important;
          }

          .container {
            max-width: 100% !important;
            padding: 0 1rem !important;
          }

          .shadow-lg, .shadow-xl {
            box-shadow: none !important;
          }

          .rounded-2xl, .rounded-lg {
            border: 1px solid #e5e7eb;
          }

          footer {
            background: white !important;
            color: black !important;
            border-top: 1px solid #e5e7eb;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </div>
  );
}