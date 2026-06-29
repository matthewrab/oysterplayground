import type { Role } from '../types';

/* Placeholder open roles (§12). Apply routes to join@oystergroup.ca (§7.9). */

export const roles: Role[] = [
  {
    _id: 'role.senior-consultant-crisis',
    title: 'Senior Consultant, Crisis & Issues',
    slug: 'senior-consultant-crisis',
    location: 'Toronto, ON',
    employmentType: 'Full-time',
    department: 'Crisis & Issues Management',
    description: [
      'We are looking for a sharp, steady consultant to support clients through their highest-stakes moments.',
      'You have several years of experience in communications, public affairs, journalism, or law, and you do your best work under pressure.',
    ],
    applyMethod: 'join@oystergroup.ca',
    open: true,
  },
  {
    _id: 'role.consultant-government-advocacy',
    title: 'Consultant, Government Advocacy',
    slug: 'consultant-government-advocacy',
    location: 'Ottawa, ON',
    employmentType: 'Full-time',
    department: 'Government Advocacy',
    description: [
      'Join our advocacy practice to help build and activate public support for clients’ priorities.',
      'You understand how decisions get made and how to bring stakeholders along.',
    ],
    applyMethod: 'join@oystergroup.ca',
    open: true,
  },
  {
    _id: 'role.communications-intern',
    title: 'Communications Intern',
    slug: 'communications-intern',
    location: 'Toronto, ON',
    employmentType: 'Internship',
    department: 'Corporate Communications',
    description: [
      'A hands-on internship for an aspiring advisor who wants to learn the craft from the front lines.',
    ],
    applyMethod: 'join@oystergroup.ca',
    open: true,
  },
];
