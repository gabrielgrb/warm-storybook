import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { DataService } from '../../services/data.service';

@Component({
    selector: 'app-new-memory',
    standalone: true,
    imports: [FormsModule],
    templateUrl: './new-memory.component.html',
    styleUrl: './new-memory.component.css'
})
export class NewMemoryComponent {
    title = '';
    body = '';
    date = this.formatDate(new Date());
    isMilestone = false;
    milestoneCategory: 'motor' | 'language' | 'physical' | 'social' = 'motor';
    uploadedPhotos: string[] = [];
    previewPhotos: { url: string; rotation: number }[] = [];

    constructor(private dataService: DataService, private router: Router) { }

    private formatDate(d: Date): string {
        return d.toISOString().split('T')[0];
    }

    onFilesDrop(event: DragEvent) {
        event.preventDefault();
        this.handleFiles(event.dataTransfer?.files);
    }

    onDragOver(event: DragEvent) {
        event.preventDefault();
    }

    onFilesSelect(event: Event) {
        const input = event.target as HTMLInputElement;
        this.handleFiles(input.files);
    }

    private handleFiles(files: FileList | null | undefined) {
        if (!files) return;
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const url = e.target?.result as string;
                    this.uploadedPhotos.push(url);
                    this.previewPhotos.push({
                        url,
                        rotation: (Math.random() - 0.5) * 6
                    });
                };
                reader.readAsDataURL(file);
            }
        }
    }

    removePhoto(index: number) {
        this.uploadedPhotos.splice(index, 1);
        this.previewPhotos.splice(index, 1);
    }

    save() {
        if (!this.title.trim()) return;
        this.dataService.addMemory({
            title: this.title,
            body: this.body,
            date: new Date(this.date),
            photos: this.uploadedPhotos,
            isMilestone: this.isMilestone,
            milestoneCategory: this.isMilestone ? this.milestoneCategory : undefined,
            chapter: 4,
            chapterTitle: 'The 6th Month'
        });
        this.router.navigate(['/chronicle']);
    }

    discard() {
        this.router.navigate(['/']);
    }
}
