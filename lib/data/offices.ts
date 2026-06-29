import type { Office } from '../types';

/* Toronto is the known HQ (§7.8). Additional Canadian offices are
   placeholders (§12) — Oyster operates across Canada. */

export const offices: Office[] = [
  {
    _id: 'office.toronto',
    city: 'Toronto',
    address: ['33 Bloor Street East', 'Toronto, ON M4W 3H1'],
    email: 'info@oystergroup.ca',
    order: 1,
  },
  {
    _id: 'office.ottawa',
    city: 'Ottawa',
    address: ['Placeholder address', 'Ottawa, ON'],
    email: 'info@oystergroup.ca',
    order: 2,
  },
  {
    _id: 'office.calgary',
    city: 'Calgary',
    address: ['Placeholder address', 'Calgary, AB'],
    email: 'info@oystergroup.ca',
    order: 3,
  },
];
