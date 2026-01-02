export enum DonationType {
  FOOD = 'Food',
  CLOTHES = 'Clothes',
  BOOKS = 'Books',
  SHELTER = 'Shelter Support',
  EDUCATION = 'Education Materials',
  OTHER = 'Other Supplies'
}

export interface UrgentNeed {
  item: string;
  quantity: string;
  urgency: 'High' | 'Medium' | 'Low';
}

export interface Orphanage {
  id: string;
  name: string;
  location: string;
  address: string;
  childCount: number;
  description: string;
  imageUrl: string;
  urgentNeeds: UrgentNeed[];
  history: string;
  contactEmail: string;
  contactPhone: string;
  foundedYear: number;
  minAge: number;
  maxAge: number;
}

export interface DonationRecord {
  id: string;
  orphanageId: string;
  orphanageName: string;
  donorName: string;
  type: DonationType;
  amountOrDescription: string;
  date: string;
}

export interface Stats {
  totalOrphanages: number;
  totalDonations: number;
  livesImpacted: number;
}