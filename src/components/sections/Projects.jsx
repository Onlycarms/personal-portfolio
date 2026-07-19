export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Full-Stack E-Commerce Platform",
      category: "Web Development",
      alignRight: true,
      bgColor: "bg-blue-50"
    },
    {
      id: 2,
      title: "Mobile Finance Application",
      category: "UI/UX & App Dev",
      alignRight: false,
      bgColor: "bg-indigo-50"
    },
    {
      id: 3,
      title: "AI Dashboard Interface",
      category: "Frontend Development",
      alignRight: true,
      bgColor: "bg-slate-50"
    }
  ];

  return (
    <section id="projects" className="section-padding bg-white border-t border-gray-100">
      <div className="container-custom">
        <div className="flex justify-between items-end mb-20">
          <h2 className="section-title mb-0 flex items-center">
            Explore My Top <br /> Creations
            <svg className="ml-4 w-12 h-12 text-gray-400 rotate-12 hidden md:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"></path>
            </svg>
          </h2>
          <a href="#" className="hidden md:inline-flex btn btn-primary px-8">
            Explore +
          </a>
        </div>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <div key={project.id} className={`flex flex-col md:flex-row items-center gap-12 ${project.alignRight ? 'md:flex-row-reverse' : ''}`}>
              
              {/* Project Info */}
              <div className="w-full md:w-1/3">
                <p className="text-gray-400 text-sm uppercase tracking-wider mb-4 font-semibold">{project.category}</p>
                <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark leading-tight mb-8">
                  {project.title}.
                </h3>
                <button className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:text-primary hover:border-primary transition-colors group">
                  <svg className="w-5 h-5 group-hover:rotate-45 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                  </svg>
                </button>
              </div>

              {/* Project Image Placeholder */}
              <div className="w-full md:w-2/3">
                <div className={`aspect-[16/10] rounded-3xl ${project.bgColor} overflow-hidden relative shadow-lg group`}>
                  <div className="absolute inset-4 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center bg-white/50 backdrop-blur-sm group-hover:bg-white/80 transition-colors">
                    <span className="text-xl font-medium text-gray-400">Project Image Placeholder</span>
                  </div>
                </div>
              </div>
              
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center md:hidden">
           <a href="#" className="btn btn-primary px-8">
            Explore +
          </a>
        </div>
      </div>
    </section>
  );
}
