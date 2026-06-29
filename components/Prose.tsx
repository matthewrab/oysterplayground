import styles from './Prose.module.css';

/* Renders body content (string paragraphs standing in for Portable Text).
   Constrained to the readable measure (§8). A typed serializer maps Sanity
   Portable Text to this same scale later. */

export default function Prose({ blocks }: { blocks: string[] }) {
  return (
    <div className={`prose ${styles.prose}`}>
      {blocks.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}
