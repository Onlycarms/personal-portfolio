import { SectionHeader } from '../ui';
import styles from './Experience.module.css';

const timeline = [
  {
    date: '2024 - Present',
    title: 'AI Trainer',
    description: 'Training and fine-tuning AI models for various applications. Developing prompts and evaluating model outputs to improve accuracy and performance.',
  },
  {
    date: '2023 - Present',
    title: 'Front End Developer',
    description: 'Building responsive and interactive web applications using modern frameworks. Creating seamless user experiences with clean, maintainable code.',
  },
  {
    date: '2022 - Present',
    title: 'UI/UX Designer',
    description: 'Designing intuitive user interfaces and conducting user research. Creating wireframes, prototypes, and high-fidelity designs.',
  },
];

const skills = [
  { name: 'HTML/CSS', level: 95 },
  { name: 'JavaScript', level: 90 },
  { name: 'React.js', level: 85 },
  { name: 'Figma', level: 88 },
  { name: 'AI/ML Tools', level: 80 },
];

export default function Experience() {
  return (
    <section id="experience" className={styles.experience}>
      <div className="container">
        <SectionHeader tag="Background" title="Experience & Skills" />
        <div className={styles.experienceContent}>
          <div className={styles.experienceTimeline}>
            {timeline.map((item, index) => (
              <div key={index} className={styles.timelineItem}>
                <div className={styles.timelineMarker}></div>
                <div className={styles.timelineContent}>
                  <span className={styles.timelineDate}>{item.date}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.skillsContainer}>
            <h3 className={styles.skillsTitle}>Technical Skills</h3>
            <div className={styles.skillsGrid}>
              {skills.map((skill) => (
                <div key={skill.name} className={styles.skillItem}>
                  <span className={styles.skillName}>{skill.name}</span>
                  <div className={styles.skillBar}>
                    <div className={styles.skillProgress} style={{ width: `${skill.level}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
