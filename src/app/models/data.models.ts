export interface Memory {
    id: string;
    title: string;
    body: string;
    date: Date;
    photos: string[];
    isMilestone: boolean;
    milestoneCategory?: 'motor' | 'language' | 'physical' | 'social';
    chapter?: number;
    chapterTitle?: string;
}

export interface Measurement {
    id: string;
    date: Date;
    weightKg: number;
    heightCm: number;
    headCm?: number;
    notes?: string;
}

export interface Milestone {
    id: string;
    name: string;
    date: Date;
    description: string;
    category: 'motor' | 'language' | 'physical' | 'social';
    imageUrl: string;
}

export interface BabyProfile {
    name: string;
    birthDate: Date;
    currentChapter: number;
    chapterTitle: string;
    chapterQuote: string;
    latestWeight: number;
    latestHeight: number;
    heroImage: string;
}
