import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen pt-16 pb-16 md:pt-24 overflow-hidden bg-dots flex flex-col">
      {/* Decorative background shapes */}
      <div className="absolute top-20 right-0 w-1/2 h-[500px] bg-blue-50 rounded-l-full blur-3xl -z-10 opacity-70"></div>
      <div className="absolute bottom-0 left-10 w-64 h-64 bg-primary/5 rounded-full blur-2xl -z-10"></div>
      
      <div className="container-custom flex-1 flex flex-col">
        <div className="flex flex-col items-start text-left w-full">
          
          {/* Text Content */}
          <div className="flex flex-col items-start text-left w-full">
            <h1 className="text-[3.5rem] md:text-[5rem] lg:text-[6rem] leading-[1.05] font-extrabold text-dark mb-4 tracking-tighter lg:whitespace-nowrap">
              Front-End Web Developer <br />
              <span className="text-primary relative inline-block">
                UI/UX Designer
                {/* Decorative plus sign */}
                <span className="absolute -top-4 -right-2 text-4xl text-primary font-normal">+</span>
              </span>
            </h1>
            
            <div className="mt-8 mb-6">
              <p className="text-sm uppercase tracking-wider font-semibold text-gray-500 mb-2">Hi, I&apos;m</p>
              <h2 className="text-3xl md:text-4xl font-bold text-dark">Marc Carmona</h2>
            </div>
            
            <p className="text-gray-600 text-lg max-w-lg mb-10 leading-relaxed">
              I&apos;m a Front End Developer and UI/UX Designer with a passion for creating beautiful, functional, and user-centered digital experiences.
            </p>
            
            <div className="flex flex-wrap items-center gap-6">
              <a href="#contact" className="btn btn-primary rounded-full px-8 py-4 shadow-lg shadow-primary/30">
                Let&apos;s Talk
              </a>
              {/* Social Links placeholder */}
              <div className="flex items-center space-x-4">
                <a href="https://github.com/Onlycarms" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:text-primary hover:border-primary transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </a>
                <a href="https://www.linkedin.com/in/marc-joseph-carmona" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:text-primary hover:border-primary transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
              </div>
            </div>
          </div>
          
          {/* Image - Commented out to allow text to extend
          <div className="order-1 lg:order-2 relative w-full flex justify-center lg:justify-end">
            <div className="relative w-[300px] h-[300px] md:w-[450px] md:h-[450px]">
              <div className="absolute inset-0 bg-dark rounded-3xl rotate-3 scale-95 origin-bottom-right transition-transform hover:rotate-6"></div>
              
              <div className="absolute inset-0 rounded-3xl overflow-hidden border-4 border-white shadow-xl z-10 bg-gray-100">
                <Image
                  src="/profile.jpg"
                  alt="Marc Carmona"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>

              <div className="absolute -left-16 bottom-10 -z-10 text-primary opacity-50 hidden md:block">
                <svg width="120" height="120" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 50 C 30 10, 70 90, 90 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
                  <path d="M10 70 C 30 30, 70 110, 90 70" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
                </svg>
              </div>
            </div>
          </div>
          */}
          
        </div>

        {/* Stats Section below Hero */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-auto pt-12 border-t border-gray-200 w-full">
          <div className="text-center md:text-left">
            <h3 className="text-4xl md:text-5xl font-bold text-dark mb-2">&lt;1</h3>
            <p className="text-gray-500 font-medium">Year Experience</p>
          </div>
          <div className="text-center md:text-left">
            <h3 className="text-4xl md:text-5xl font-bold text-dark mb-2">12+</h3>
            <p className="text-gray-500 font-medium">Projects Completed</p>
          </div>
          <div className="text-center md:text-left col-span-2 md:col-span-1">
            <h3 className="text-4xl md:text-5xl font-bold text-dark mb-2">12+</h3>
            <p className="text-gray-500 font-medium">Tech Stacks</p>
          </div>
        </div>
      </div>
    </section>
  );
}
