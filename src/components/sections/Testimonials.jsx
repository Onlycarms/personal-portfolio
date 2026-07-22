export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      text: "Marc is an exceptional developer. His attention to detail and ability to translate complex requirements into beautiful user interfaces is highly recommended!",
      name: "Alex Rivera",
      role: "Product Manager",
    },
    {
      id: 2,
      text: "Working with Marc was a great experience. He delivered the project on time and exceeded our expectations in terms of quality and performance.",
      name: "Sarah Jenkins",
      role: "CEO, TechStart",
    },
  ];

  return (
    <section id="testimonials" className="section-padding bg-primary relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-black/5 rounded-full blur-2xl translate-y-1/3 -translate-x-1/3"></div>

      <div className="container-custom relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 max-w-xl">
          See My Client <br /> Feedback
          <span className="inline-block ml-4 animate-bounce">💬</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white/10 backdrop-blur-md border border-white/20 p-10 rounded-3xl relative">
              <div className="absolute top-10 right-10 text-white/20">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21L16.017 14.604C15.65 14.646 15.313 14.673 15.011 14.673C13.435 14.673 12.221 14.195 11.368 13.238C10.515 12.28 10.089 11.085 10.089 9.654C10.089 8.243 10.601 7.03 11.626 6.014C12.651 4.998 13.921 4.49 15.435 4.49C16.929 4.49 18.154 4.994 19.109 6.002C20.065 7.01 20.543 8.261 20.543 9.755C20.543 11.054 20.25 12.38 19.664 13.731L16.593 21H14.017ZM6.42599 21L8.42599 14.604C8.05899 14.646 7.72199 14.673 7.41999 14.673C5.84399 14.673 4.62999 14.195 3.77699 13.238C2.92399 12.28 2.49799 11.085 2.49799 9.654C2.49799 8.243 3.00999 7.03 4.03499 6.014C5.05999 4.998 6.32999 4.49 7.84399 4.49C9.33799 4.49 10.563 4.994 11.518 6.002C12.474 7.01 12.952 8.261 12.952 9.755C12.952 11.054 12.659 12.38 12.073 13.731L9.00199 21H6.42599Z" />
                </svg>
              </div>
              <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-10 relative z-10 font-medium">
                &quot;{testimonial.text}&quot;
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-white/20 border-2 border-white/30 mr-4 overflow-hidden">
                   {/* Avatar Placeholder */}
                   <div className="w-full h-full bg-blue-300"></div>
                </div>
                <div>
                  <h4 className="text-white font-bold">{testimonial.name}</h4>
                  <p className="text-white/70 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Client Logos Carousel/Row */}
        <div className="pt-12 border-t border-white/10 flex flex-wrap justify-center gap-12 md:justify-between items-center opacity-70 grayscale contrast-200">
          <span className="text-2xl font-bold text-white font-primary">Camilo</span>
          <span className="text-2xl font-bold text-white font-primary">Ozmij</span>
          <span className="text-2xl font-bold text-white font-primary">Portal</span>
          <span className="text-2xl font-bold text-white font-primary">Microsoft</span>
          <span className="text-2xl font-bold text-white font-primary">Dribbble</span>
        </div>
      </div>
    </section>
  );
}
