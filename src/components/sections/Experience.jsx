export default function Experience() {
  const timeline = [
    {
      date: "2023 - Present",
      title: "Front End Developer",
      description:
        "Building responsive and interactive web applications using modern frameworks. Creating seamless user experiences with clean, maintainable code.",
    },
    {
      date: "2022 - Present",
      title: "UI/UX Designer",
      description:
        "Designing intuitive user interfaces and conducting user research. Creating wireframes, prototypes, and high-fidelity designs.",
    },
  ];

  return (
    <section id="experience" className="section-padding bg-transparent border-t border-gray-100">
      <div className="container-custom">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider font-semibold text-primary mb-2">Background</p>
          <h2 className="section-title mb-0">Experience & Skills</h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-primary/20 pl-8 md:pl-12 space-y-12">
            {timeline.map((item, index) => (
              <div key={index} className="relative group">
                {/* Timeline dot */}
                <div className="absolute -left-[41px] md:-left-[57px] top-1 w-5 h-5 rounded-full bg-white border-4 border-primary/50 group-hover:border-primary group-hover:scale-125 transition-all duration-300"></div>
                
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 group-hover:shadow-md transition-shadow">
                  <span className="inline-block py-1 px-3 rounded-full bg-blue-50 text-primary text-xs font-bold mb-4">
                    {item.date}
                  </span>
                  <h3 className="text-2xl font-bold text-dark mb-3">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
