import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Memory } from '../../models/data.models';

@Component({
    selector: 'app-chronicle',
    standalone: true,
    imports: [DatePipe],
    templateUrl: './chronicle.component.html',
    styleUrl: './chronicle.component.css'
})
export class ChronicleComponent implements OnInit {
    chapters: { title: string; memories: Memory[] }[] = [];

    constructor(private dataService: DataService) { }

    ngOnInit() {
        const map = this.dataService.getMemoriesByChapter();
        this.chapters = Array.from(map.entries()).map(([title, memories]) => ({
            title,
            memories: memories.sort((a, b) => a.date.getTime() - b.date.getTime())
        }));
    }

    getFirstLetter(body: string): string {
        return body.charAt(0);
    }

    getRestOfFirstParagraph(body: string): string {
        const first = body.split('\n')[0];
        return first.substring(1);
    }

    getRemainingParagraphs(body: string): string[] {
        const parts = body.split('\n');
        return parts.slice(1).filter(p => p.trim().length > 0);
    }
}
