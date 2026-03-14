import { create } from 'zustand';

interface DigitalTwinState {
  skills: string[];
  resumeScore: number;
  assessmentsPassed: number;
  interviewsCompleted: number;
  addSkill: (skill: string) => void;
  updateResumeScore: (score: number) => void;
  incrementAssessments: () => void;
  incrementInterviews: () => void;
}

export const useDigitalTwinStore = create<DigitalTwinState>((set) => ({
  skills: ['React', 'TypeScript', 'Node.js'],
  resumeScore: 75,
  assessmentsPassed: 0,
  interviewsCompleted: 0,
  addSkill: (skill) => set((state) => ({ 
    skills: state.skills.includes(skill) ? state.skills : [...state.skills, skill] 
  })),
  updateResumeScore: (score) => set({ resumeScore: score }),
  incrementAssessments: () => set((state) => ({ assessmentsPassed: state.assessmentsPassed + 1 })),
  incrementInterviews: () => set((state) => ({ interviewsCompleted: state.interviewsCompleted + 1 })),
}));
