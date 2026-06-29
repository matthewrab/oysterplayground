'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Portrait } from '../Media';
import { TIER_LABELS, type Person, type PersonTier } from '@/lib/types';
import styles from './PeopleGrid.module.css';

/* Team grid with a bio POP-UP (the People page was folded into /about and bios
   open in a modal). Renders a flat grid (optionally grouped). `small` packs
   more, smaller tiles; `fullColor` shows colour portraits instead of duotone. */

type Group = { tier: PersonTier; people: Person[] };

export default function PeopleGrid({
  people,
  groups,
  small = false,
  fullColor = false,
}: {
  people?: Person[];
  groups?: Group[];
  small?: boolean;
  fullColor?: boolean;
}) {
  const [active, setActive] = useState<Person | null>(null);

  const renderCard = (p: Person) => (
    <button key={p.slug} type="button" className={styles.card} onClick={() => setActive(p)} aria-haspopup="dialog">
      <span className={styles.portrait}>
        <Portrait name={p.name} src={p.portrait} fullColor={fullColor} />
      </span>
      <span className={styles.meta}>
        <span className={styles.name}>{p.name}</span>
        <span className={styles.role}>{p.role}</span>
      </span>
    </button>
  );

  const gridClass = `${styles.grid} ${small ? styles.small : ''}`;

  return (
    <>
      {groups ? (
        groups.map((g) => (
          <div key={g.tier} className={styles.group}>
            <p className={styles.groupHead}>{TIER_LABELS[g.tier]}</p>
            <div className={gridClass}>{g.people.map(renderCard)}</div>
          </div>
        ))
      ) : (
        <div className={gridClass}>{(people ?? []).map(renderCard)}</div>
      )}

      {active && (
        <PersonModal person={active} fullColor={fullColor} onClose={() => setActive(null)} />
      )}
    </>
  );
}

function initials(name: string) {
  return name.split(' ').map((p) => p[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();
}

function PersonModal({
  person,
  fullColor,
  onClose,
}: {
  person: Person;
  fullColor: boolean;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const f = ref.current?.querySelectorAll<HTMLElement>('a, button');
        if (!f || !f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className={styles.scrim} role="presentation" onClick={onClose}>
      <div
        ref={ref}
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-label={`${person.name}, ${person.role}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button ref={closeRef} type="button" className={styles.close} onClick={onClose} aria-label="Close">
          Close
        </button>

        <div className={styles.modalGrid}>
          <div className={`${styles.modalPortrait} ${fullColor ? '' : styles.modalDuotone}`}>
            {person.portrait ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={person.portrait} alt={person.name} className={styles.modalImg} />
            ) : (
              <span className={styles.modalInitials} aria-hidden="true">{initials(person.name)}</span>
            )}
          </div>

          <div className={styles.modalBody}>
            <p className={styles.modalTier}>{TIER_LABELS[person.tier]}</p>
            <h2 className={styles.modalName}>{person.name}</h2>
            <p className={styles.modalRole}>{person.role}</p>

            <div className={styles.bio}>
              {person.bio.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className={styles.contact}>
              <a href={`mailto:${person.email}`} className={styles.contactLink}>
                {person.email}
              </a>
              {person.linkedin && (
                <a href={person.linkedin} target="_blank" rel="noreferrer" className={styles.contactLink}>
                  LinkedIn ↗
                </a>
              )}
              <Link href={`/people/${person.slug}`} className={styles.contactLink}>
                Full profile →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
