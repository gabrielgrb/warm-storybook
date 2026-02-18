import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Milestone } from '../../models/data.models';

@Component({
    selector: 'app-milestones',
    standalone: true,
    imports: [DatePipe],
    templateUrl: './milestones.component.html',
    styleUrl: './milestones.component.css'
})
export class MilestonesComponent implements OnInit {
    milestones: Milestone[] = [];
    activeFilter = 'all';
    flippedCards: Set<string> = new Set();

    filters = [
        { key: 'all', label: 'All' },
        { key: 'motor', label: 'Motor' },
        { key: 'language', label: 'Language' },
        { key: 'physical', label: 'Physical' },
        { key: 'social', label: 'Social' }
    ];

    constructor(private dataService: DataService) { }

    ngOnInit() {
        this.milestones = this.dataService.getMilestones();
    }

    setFilter(key: string) {
        this.activeFilter = key;
        this.milestones = this.dataService.getMilestones(key);
        this.flippedCards.clear();
    }

    toggleFlip(id: string) {
        if (this.flippedCards.has(id)) {
            this.flippedCards.delete(id);
        } else {
            this.flippedCards.add(id);
        }
    }

    isFlipped(id: string): boolean {
        return this.flippedCards.has(id);
    }
}
