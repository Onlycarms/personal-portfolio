import { SectionHeader } from "../ui";
import styles from "@/styles/sections/Testimonials.module.css";

const testimonials = [
  {
    initials: "JD",
    name: "John Doe",
    role: "Backend Developer",
    quote:
      "Marc is an exceptional developer with a keen eye for design. His work consistently exceeds expectations and he's always a pleasure to collaborate with.",
  },
  {
    initials: "JS",
    name: "Jane Smith",
    role: "Project Manager",
    quote:
      "Working with Marc has been incredible. His understanding of UI/UX principles combined with his technical skills makes him a valuable team member.",
  },
  {
    initials: "MJ",
    name: "Mike Johnson",
    role: "UI Designer",
    quote:
      "Marc brings creativity and precision to every project. His attention to detail and user-centric approach results in outstanding digital experiences.",
  },
  {
    initials: "EW",
    name: "Emily Wilson",
    role: "Data Scientist",
    quote:
      "His expertise in AI training and front-end development creates a unique perspective that benefits every project he touches.",
  },
  {
    initials: "RB",
    name: "Robert Brown",
    role: "DevOps Engineer",
    quote:
      "Reliable, creative, and always delivering quality work. Marc is the kind of professional every team needs.",
  },
];

export default function Testimonials() {
  // Duplicate testimonials for infinite scroll effect
  const allTestimonials = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className={styles.testimonials}>
      <div className="container">
        <SectionHeader tag="Feedback" title="What They Say" />
      </div>
      <div className={styles.testimonialsWrapper}>
        <div className={styles.testimonialsTrack}>
          {allTestimonials.map((testimonial, index) => (
            <div key={index} className={styles.testimonialCard}>
              <div className={styles.testimonialContent}>
                <div className={styles.quoteIcon}>&ldquo;</div>
                <p>&ldquo;{testimonial.quote}&rdquo;</p>
              </div>
              <div className={styles.testimonialAuthor}>
                <div className={styles.authorAvatar}>
                  {testimonial.initials}
                </div>
                <div className={styles.authorInfo}>
                  <h4>{testimonial.name}</h4>
                  <span>{testimonial.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
