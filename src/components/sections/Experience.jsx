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
    <section id="experience" className="section-padding bg-transparent">
      <div className="container-custom">
        <div className="text-center mb-16">
          <p className="text-sm uppercase tracking-wider font-semibold text-primary mb-2">Background</p>
          <h2 className="section-title mb-0 font-primary font-bold text-dark dark:text-white">Experience & Skills</h2>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {timeline.map((item, index) => (
            <div key={index} className="bg-white dark:bg-slate-900 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-slate-800 hover:shadow-md transition-shadow">
              <span className="inline-block py-1 px-3 rounded-full bg-blue-50 dark:bg-blue-950/60 text-primary text-xs font-bold mb-4">
                {item.date}
              </span>
              <h3 className="text-2xl font-bold text-dark dark:text-white mb-3">{item.title}</h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
