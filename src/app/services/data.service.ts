import { Injectable } from '@angular/core';
import { BabyProfile, Measurement, Memory, Milestone } from '../models/data.models';

@Injectable({ providedIn: 'root' })
export class DataService {

    private profile: BabyProfile = {
        name: 'Sofia',
        birthDate: new Date(2025, 7, 15),
        currentChapter: 4,
        chapterTitle: 'The 6th Month',
        chapterQuote: 'Little hands exploring a big world, discovering new textures and tastes every single day.',
        latestWeight: 8.2,
        latestHeight: 68,
        heroImage: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=800&q=80'
    };

    private memories: Memory[] = [
        {
            id: '1', title: 'Welcome Home', body: 'The drive home was the quietest and loudest journey of our lives. Every bump in the road felt like a mountain, every turn a leap of faith. But when we finally walked through the front door, the house felt different. It wasn\'t just a house anymore; it was a home waiting for its newest, tiniest resident.\n\nThe sunlight streamed through the nursery window just as we laid you down. You didn\'t cry. You just stared up at the mobile with eyes that seemed to hold the secrets of the universe. We sat there for hours, just watching you breathe, afraid to break the spell.',
            date: new Date(2025, 7, 17), photos: ['https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600&q=80'], isMilestone: false, chapter: 1, chapterTitle: 'The Beginning'
        },
        {
            id: '2', title: 'First Bath', body: 'You were not a fan of the water at first! A lot of splashing and a very distinct pout. But the warm towel afterwards? Pure bliss. You went from screaming banshee to the most serene little burrito in under ten seconds.',
            date: new Date(2025, 7, 20), photos: ['https://images.unsplash.com/photo-1544126592-807ade215a0b?w=600&q=80'], isMilestone: false, chapter: 1, chapterTitle: 'The Beginning'
        },
        {
            id: '3', title: 'First Real Smile', body: 'We weren\'t sure if it was just gas at first, but then she looked right at me and beamed. It lit up the whole room. A morning surprise that made everything worth it.',
            date: new Date(2025, 8, 10), photos: ['https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?w=600&q=80'], isMilestone: true, milestoneCategory: 'social', chapter: 2, chapterTitle: 'Tiny Discoveries'
        },
        {
            id: '4', title: 'Sleep? What is Sleep?', body: 'We have officially entered the "zombie mode" phase. You have decided that 3 AM is the perfect time to practice your vocal range. It\'s impressive, really, how much volume can come out of such tiny lungs.\n\nCoffee is our best friend now.',
            date: new Date(2025, 8, 25), photos: [], isMilestone: false, chapter: 2, chapterTitle: 'Tiny Discoveries'
        },
        {
            id: '5', title: 'Standing Tall!', body: 'She grabbed the edge of the coffee table and pulled herself up. The look of determination was fierce! She held it for 10 seconds before gracefully toppling back onto her padded bottom.',
            date: new Date(2025, 11, 5), photos: ['https://images.unsplash.com/photo-1596460107916-430662021049?w=600&q=80'], isMilestone: true, milestoneCategory: 'motor', chapter: 3, chapterTitle: 'Growing Stronger'
        },
        {
            id: '6', title: 'First Tooth', body: 'Discovered while feeding. It explains all the fussiness this week. Just one tiny pearl on the bottom gum. Sharp little thing!',
            date: new Date(2025, 12, 1), photos: ['https://images.unsplash.com/photo-1519689373023-dd07c6c52f73?w=600&q=80'], isMilestone: true, milestoneCategory: 'physical', chapter: 4, chapterTitle: 'The 6th Month'
        },
        {
            id: '7', title: 'Carrots Everywhere', body: 'We tried mashed carrots today. Most of it ended up on his nose, but he seemed to like the taste! The Great Carrot Incident will be remembered.',
            date: new Date(2026, 0, 8), photos: ['https://images.unsplash.com/photo-1504712598893-24159a89200e?w=600&q=80'], isMilestone: false, chapter: 4, chapterTitle: 'The 6th Month'
        },
        {
            id: '8', title: 'On the Move', body: 'It\'s official, we need to baby-proof. He figured out how to scooch forward and made a beeline for the cat. No longer stationary — the adventure begins!',
            date: new Date(2026, 0, 20), photos: ['https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&q=80'], isMilestone: true, milestoneCategory: 'motor', chapter: 4, chapterTitle: 'The 6th Month'
        },
        {
            id: '9', title: '8 Hours!!', body: 'A miracle occurred. We woke up in a panic because it was so quiet. She slept from 10pm to 6am. We feel like new people. Is this what being rested feels like?',
            date: new Date(2026, 1, 1), photos: [], isMilestone: true, milestoneCategory: 'physical', chapter: 4, chapterTitle: 'The 6th Month'
        }
    ];

    private measurements: Measurement[] = [
        { id: '1', date: new Date(2025, 7, 15), weightKg: 3.4, heightCm: 50, headCm: 35, notes: 'Birth' },
        { id: '2', date: new Date(2025, 8, 15), weightKg: 4.2, heightCm: 54, headCm: 37, notes: '1 month' },
        { id: '3', date: new Date(2025, 9, 15), weightKg: 5.1, heightCm: 57, headCm: 39, notes: '2 months' },
        { id: '4', date: new Date(2025, 10, 15), weightKg: 6.0, heightCm: 60, headCm: 40, notes: '3 months' },
        { id: '5', date: new Date(2025, 11, 15), weightKg: 6.8, heightCm: 63, headCm: 41, notes: '4 months' },
        { id: '6', date: new Date(2026, 0, 15), weightKg: 7.5, heightCm: 65, headCm: 42, notes: '5 months' },
        { id: '7', date: new Date(2026, 1, 15), weightKg: 8.2, heightCm: 68, headCm: 43, notes: '6 months' },
    ];

    private milestones: Milestone[] = [
        { id: '1', name: 'First Real Smile', date: new Date(2025, 8, 10), description: 'We weren\'t sure if it was just gas at first, but then she looked right at me and beamed. It lit up the whole room.', category: 'social', imageUrl: 'https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?w=600&q=80' },
        { id: '2', name: 'Standing Tall!', date: new Date(2025, 11, 5), description: 'She grabbed the edge of the coffee table and pulled herself up. The look of determination was fierce! She held it for 10 seconds.', category: 'motor', imageUrl: 'https://images.unsplash.com/photo-1596460107916-430662021049?w=600&q=80' },
        { id: '3', name: 'First Tooth', date: new Date(2025, 12, 1), description: 'Discovered while feeding. It explains all the fussiness this week. Just one tiny pearl on the bottom gum.', category: 'physical', imageUrl: 'https://images.unsplash.com/photo-1519689373023-dd07c6c52f73?w=600&q=80' },
        { id: '4', name: 'Carrots Everywhere', date: new Date(2026, 0, 8), description: 'We tried mashed carrots today. Most of it ended up on his nose, but he seemed to like the taste!', category: 'physical', imageUrl: 'https://images.unsplash.com/photo-1504712598893-24159a89200e?w=600&q=80' },
        { id: '5', name: 'On the Move', date: new Date(2026, 0, 20), description: 'It\'s official, we need to baby-proof. He figured out how to scooch forward and made a beeline for the cat.', category: 'motor', imageUrl: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=600&q=80' },
        { id: '6', name: '8 Hours!!', date: new Date(2026, 1, 1), description: 'A miracle occurred. She slept from 10pm to 6am. We feel like new people.', category: 'physical', imageUrl: 'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=600&q=80' },
    ];

    getProfile(): BabyProfile {
        return { ...this.profile };
    }

    getMemories(): Memory[] {
        return [...this.memories].sort((a, b) => b.date.getTime() - a.date.getTime());
    }

    getMemoriesByChapter(): Map<string, Memory[]> {
        const map = new Map<string, Memory[]>();
        for (const m of this.memories) {
            const key = `Chapter ${m.chapter}: ${m.chapterTitle}`;
            if (!map.has(key)) map.set(key, []);
            map.get(key)!.push(m);
        }
        return map;
    }

    addMemory(memory: Omit<Memory, 'id'>): void {
        this.memories.push({ ...memory, id: Date.now().toString() });
    }

    getMeasurements(): Measurement[] {
        return [...this.measurements].sort((a, b) => a.date.getTime() - b.date.getTime());
    }

    addMeasurement(m: Omit<Measurement, 'id'>): void {
        this.measurements.push({ ...m, id: Date.now().toString() });
        this.profile.latestWeight = m.weightKg;
        this.profile.latestHeight = m.heightCm;
    }

    getMilestones(category?: string): Milestone[] {
        let result = [...this.milestones];
        if (category && category !== 'all') {
            result = result.filter(m => m.category === category);
        }
        return result.sort((a, b) => b.date.getTime() - a.date.getTime());
    }

    getBabyAgeDays(): number {
        const now = new Date();
        const diff = now.getTime() - this.profile.birthDate.getTime();
        return Math.floor(diff / (1000 * 60 * 60 * 24));
    }

    getBabyAgeString(): string {
        const totalDays = this.getBabyAgeDays();
        const months = Math.floor(totalDays / 30);
        const days = totalDays % 30;
        return `${months}m ${days}d`;
    }
}
