export interface Skill {
  id: string;
  name: string;
  level: 'beginner' | 'intermediate' | 'expert';
}

export interface Interest {
  id: string;
  name: string;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  difficulty: 'Low' | 'Medium' | 'High';
  timeToReturn: string;
  potentialIncome: string;
  steps: string[];
  requiredSkills: string[];
}

export interface UserProfile {
  skills: Skill[];
  interests: Interest[];
  availability: string;
  goal: string;
}
