import type { Person } from '@/payload-types';

export function groupMembers(people: Person[]) {
  return {
    featured: people.filter((person) => person.group !== 'alumni' && person.featured),
    board: people.filter((person) => person.group !== 'alumni' && !person.featured),
    featuredAlumni: people.filter((person) => person.group === 'alumni' && person.featured),
    alumni: people.filter((person) => person.group === 'alumni' && !person.featured),
  };
}
