export interface Animal {
  id: number;
  name: string;
  description: string;
  category: string;
}

export interface AnimalCreate {
  name: string;
  description: string;
  category: string;
}

export interface AnimalUpdate {
  name: string;
  description: string;
  category: string;
}