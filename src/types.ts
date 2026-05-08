/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Gender = 'male' | 'female' | 'other';

export interface Person {
  id: string;
  firstName: string;
  lastName: string;
  birthDate?: string;
  deathDate?: string;
  gender: Gender;
  bio?: string;
  avatar?: string;
  
  // Relationships
  fatherId?: string;
  motherId?: string;
  spouseId?: string;
  childrenIds: string[];
}

export interface FamilyTreeData {
  persons: Record<string, Person>;
  rootId: string;
}
