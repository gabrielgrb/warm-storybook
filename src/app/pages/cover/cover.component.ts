import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DataService } from '../../services/data.service';
import { BabyProfile, Memory } from '../../models/data.models';

@Component({
    selector: 'app-cover',
    standalone: true,
    imports: [RouterLink],
    templateUrl: './cover.component.html',
    styleUrl: './cover.component.css'
})
export class CoverComponent implements OnInit {
    profile!: BabyProfile;
    ageString = '';
    latestMemory!: Memory;
    recentMemories: Memory[] = [];

    constructor(private dataService: DataService) { }

    ngOnInit() {
        this.profile = this.dataService.getProfile();
        this.ageString = this.dataService.getBabyAgeString();
        const memories = this.dataService.getMemories();
        this.latestMemory = memories[0];
        this.recentMemories = memories.slice(0, 3);
    }
}
