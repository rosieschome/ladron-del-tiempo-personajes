export interface Character {
  id: string;
  name: string;
  role?: string;
  description: string;
  details?: string[];
  imageUrl?: string;
}

export interface CharacterGroup {
  id: string;
  title: string;
  description?: string;
  characters: Character[];
}