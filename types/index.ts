export interface Player {
  id: number;
  name: string;
  position: string;
  jerseyNumber: number;
  photo: string;
  nationality: string;
  age: number;
  goals?: number;
  assists?: number;
  isCoach?: boolean;
  isNew?: boolean;
}

export interface Fixture {
  id: number;
  opponent: string;
  date: string;
  time: string;
  venue: string;
  competition: string;
  isHome: boolean;
  opponentLogo?: string;
}

export interface Result {
  id: number;
  opponent: string;
  date: string;
  venue: string;
  competition: string;
  goalsFor: number;
  goalsAgainst: number;
  isHome: boolean;
}

export interface LeagueTeam {
  position: number;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: ('W' | 'D' | 'L')[];
  isHighlighted?: boolean;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: 'jersey' | 'kit' | 'cap' | 'accessories';
  description: string;
  sizes?: string[];
  isNew?: boolean;
  isSoldOut?: boolean;
}

export interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  publishedAt: string;
  category: string;
}

export interface Sponsor {
  id: number;
  name: string;
  logo: string;
  tier: 'gold' | 'silver' | 'bronze';
  url: string;
}
