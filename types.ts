
export interface Course {
  id: string;
  title: string;
  items: string[];
}

export interface EventOrder {
  id: string; // Identificativo unico per l'archivio
  clientName: string;
  eventDate: string;
  eventTime: string;
  adults: number;
  children: number;
  paxCeliaci: number;
  paxVegani: number;
  paxVegetariani: number;
  intolerances: string;
  courses: Course[];
  lastModified?: number;
}

export const TIME_SLOTS = [
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "19:00", "19:30", "20:00", "20:30", "21:00"
];
