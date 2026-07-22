export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-transparent relative overflow-hidden border-b border-gray-100">
      
      {/* Decorative scribbles - SVG placeholders */}
      <div className="absolute top-20 left-10 text-gray-200 hidden lg:block -z-10">
        <svg width="200" height="150" viewBox="0 0 200 150" fill="none">
          <path d="M10 75 C 50 10, 150 140, 190 75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <path d="M10 95 C 50 30, 150 160, 190 95" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>
      <div className="absolute bottom-20 right-10 text-gray-200 hidden lg:block -z-10">
        <svg width="200" height="150" viewBox="0 0 200 150" fill="none">
           <path d="M10 75 C 50 140, 150 10, 190 75" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
           <path d="M10 55 C 50 120, 150 -10, 190 55" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      </div>

      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-20 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary rounded-full blur-[100px] opacity-20 -z-10"></div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-dark leading-tight">
            Anything in Mind? <br />
            Let&apos;s Talk
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Contact Info */}
          <div>
            <div className="flex items-center mb-6">
               <div className="w-12 h-12 bg-dark rounded-xl flex items-center justify-center text-white mr-4 shadow-lg">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
               </div>
               <span className="text-xl font-bold text-dark">Say hi</span>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-dark mb-6 leading-tight max-w-md">
              Today, improve your business with quality.
            </h3>
            
            <a href="mailto:marccarmona@example.com" className="text-gray-500 hover:text-primary transition-colors text-lg inline-flex items-center">
              marccarmona@example.com
            </a>
          </div>

          {/* Right Side: Contact Form */}
          <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100">
            <h4 className="text-lg font-semibold text-gray-500 mb-8 uppercase tracking-wider">Start a Project</h4>
            <form className="space-y-6">
              <div>
                <input 
                  type="email" 
                  placeholder="Enter Your Email" 
                  className="w-full px-6 py-5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all outline-none text-dark placeholder-gray-400 font-medium"
                />
              </div>
              <div>
                <textarea 
                  placeholder="Tell me about your project" 
                  rows="4"
                  className="w-full px-6 py-5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all outline-none text-dark placeholder-gray-400 font-medium resize-none"
                ></textarea>
              </div>
              <div className="flex items-center gap-4">
                <button type="button" className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"></path>
                  </svg>
                </button>
                <button type="submit" className="flex-1 btn btn-primary py-5 rounded-2xl bg-dark hover:bg-black shadow-lg shadow-dark/20 text-lg">
                  Submit 
                </button>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
