import { SectionHeader } from "../ui";

const services = [
  {
    title: "Web Application Development",
    description: "Building scalable, performant web applications with modern tech stacks.",
    features: [
      "Custom React / Next.js Apps",
      "API Integration",
      "Responsive Interfaces",
      "Performance Optimization"
    ],
    theme: "primary", // blue background
  },
  {
    title: "UI/UX Design & Development",
    description: "Creating intuitive and aesthetically pleasing user experiences.",
    features: [
      "Wireframing",
      "Prototyping",
      "Interactive Design",
      "Figma to Code"
    ],
    theme: "secondary", // light blue
  },
  {
    title: "AI Training & Integration",
    description: "Empowering applications with AI capabilities and training.",
    features: [
      "AI Prompt Engineering",
      "Chatbot Integration",
      "Data Processing",
      "Model Fine-Tuning"
    ],
    theme: "light", // white/light gray
  }
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-white relative">
      <div className="container-custom">
        <div className="flex justify-between items-end mb-16">
          <h2 className="section-title mb-0 max-w-xl">
            All kind of <br/> coding solution.
          </h2>
          <a href="#projects" className="hidden md:inline-flex btn btn-secondary rounded-full">
            Explore +
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div 
              key={index}
              className={`p-10 rounded-3xl transition-transform hover:-translate-y-2 duration-300 relative overflow-hidden group ${
                service.theme === 'primary' ? 'bg-primary text-white shadow-xl shadow-primary/20' : 
                service.theme === 'secondary' ? 'bg-blue-50 text-dark border border-blue-100' :
                'bg-gray-50 text-dark border border-gray-100'
              }`}
            >
              {/* Icon placeholder */}
              <div className={`w-12 h-12 rounded-2xl mb-8 flex items-center justify-center ${
                service.theme === 'primary' ? 'bg-white/20' : 'bg-white shadow-sm'
              }`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={service.theme === 'primary' ? 'text-white' : 'text-primary'}>
                  <polyline points="16 18 22 12 16 6"></polyline>
                  <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
              </div>

              <h3 className={`text-2xl font-bold mb-4 font-primary ${service.theme === 'primary' ? 'text-white' : 'text-dark'}`}>
                {service.title}
              </h3>
              
              <p className={`mb-8 text-sm leading-relaxed ${service.theme === 'primary' ? 'text-blue-100' : 'text-gray-500'}`}>
                {service.description}
              </p>

              <ul className="space-y-3 mb-12">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-sm font-medium">
                    <svg className={`w-4 h-4 mr-3 ${service.theme === 'primary' ? 'text-white' : 'text-primary'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className={service.theme === 'primary' ? 'text-white/90' : 'text-gray-700'}>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Bottom right arrow button */}
              <button className={`absolute bottom-8 right-8 w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                service.theme === 'primary' ? 'bg-white text-primary hover:bg-gray-100' : 'bg-white border border-gray-200 text-dark hover:border-primary hover:text-primary shadow-sm'
              }`}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
