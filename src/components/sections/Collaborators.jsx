import { SectionHeader } from '../ui';
import styles from './Collaborators.module.css';

const collaborators = [
  { initials: 'JD', name: 'John Doe', role: 'Backend Developer' },
  { initials: 'JS', name: 'Jane Smith', role: 'Project Manager' },
  { initials: 'MJ', name: 'Mike Johnson', role: 'UI Designer' },
  { initials: 'EW', name: 'Emily Wilson', role: 'Data Scientist' },
  { initials: 'RB', name: 'Robert Brown', role: 'DevOps Engineer' },
  { initials: 'AL', name: 'Anna Lee', role: 'Content Strategist' },
];

export default function Collaborators() {
  return (
    <section id="collaborators" className={styles.collaborators}>
      <div className="container">
        <SectionHeader tag="Network" title="Collaborators" />
        <div className={styles.collaboratorsGrid}>
          {collaborators.map((collab) => (
            <div key={collab.name} className={styles.collaboratorCard}>
              <div className={styles.collaboratorAvatar}>
                <div className={styles.avatarPlaceholder}>{collab.initials}</div>
              </div>
              <h3>{collab.name}</h3>
              <p>{collab.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
