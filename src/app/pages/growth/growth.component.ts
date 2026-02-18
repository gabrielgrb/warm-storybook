import { Component, OnInit, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Measurement } from '../../models/data.models';

@Component({
    selector: 'app-growth',
    standalone: true,
    imports: [FormsModule, DatePipe],
    templateUrl: './growth.component.html',
    styleUrl: './growth.component.css'
})
export class GrowthComponent implements OnInit, AfterViewInit {
    measurements: Measurement[] = [];
    showForm = false;
    newDate = '';
    newWeight = 0;
    newHeight = 0;
    newNotes = '';

    @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;

    constructor(private dataService: DataService) { }

    ngOnInit() {
        this.measurements = this.dataService.getMeasurements();
        this.newDate = new Date().toISOString().split('T')[0];
    }

    ngAfterViewInit() {
        this.drawChart();
    }

    drawChart() {
        const canvas = this.chartCanvas.nativeElement;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);

        const w = rect.width;
        const h = rect.height;
        const padding = { top: 30, right: 30, bottom: 50, left: 50 };
        const chartW = w - padding.left - padding.right;
        const chartH = h - padding.top - padding.bottom;

        // Clear
        ctx.clearRect(0, 0, w, h);

        // Grid lines
        ctx.strokeStyle = '#E0E5EC';
        ctx.lineWidth = 0.5;
        const gridLines = 6;
        for (let i = 0; i <= gridLines; i++) {
            const y = padding.top + (chartH / gridLines) * i;
            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(w - padding.right, y);
            ctx.stroke();
        }

        if (this.measurements.length === 0) return;

        const weights = this.measurements.map(m => m.weightKg);
        const minW = Math.min(...weights) - 0.5;
        const maxW = Math.max(...weights) + 0.5;

        // Y-axis labels
        ctx.fillStyle = '#8D8D8D';
        ctx.font = '11px Lato, sans-serif';
        ctx.textAlign = 'right';
        for (let i = 0; i <= gridLines; i++) {
            const val = maxW - ((maxW - minW) / gridLines) * i;
            const y = padding.top + (chartH / gridLines) * i;
            ctx.fillText(val.toFixed(1) + 'kg', padding.left - 8, y + 4);
        }

        // X-axis labels
        ctx.textAlign = 'center';
        this.measurements.forEach((m, i) => {
            const x = padding.left + (chartW / (this.measurements.length - 1 || 1)) * i;
            const label = m.date.toLocaleDateString('en-US', { month: 'short' });
            ctx.fillText(label, x, h - padding.bottom + 20);
        });

        // Data line - hand-drawn style
        ctx.strokeStyle = '#8B5E3C';
        ctx.lineWidth = 2.5;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.beginPath();
        this.measurements.forEach((m, i) => {
            const x = padding.left + (chartW / (this.measurements.length - 1 || 1)) * i;
            const y = padding.top + chartH - ((m.weightKg - minW) / (maxW - minW)) * chartH;
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                // Slight offset for hand-drawn feel
                const jitter = (Math.random() - 0.5) * 1.5;
                ctx.lineTo(x + jitter, y + jitter);
            }
        });
        ctx.stroke();

        // Data points
        this.measurements.forEach((m, i) => {
            const x = padding.left + (chartW / (this.measurements.length - 1 || 1)) * i;
            const y = padding.top + chartH - ((m.weightKg - minW) / (maxW - minW)) * chartH;

            ctx.beginPath();
            ctx.arc(x, y, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#F9F5F0';
            ctx.fill();
            ctx.strokeStyle = '#8B5E3C';
            ctx.lineWidth = 2;
            ctx.stroke();
        });
    }

    toggleForm() {
        this.showForm = !this.showForm;
    }

    addMeasurement() {
        if (!this.newWeight || !this.newHeight) return;
        this.dataService.addMeasurement({
            date: new Date(this.newDate),
            weightKg: this.newWeight,
            heightCm: this.newHeight,
            notes: this.newNotes
        });
        this.measurements = this.dataService.getMeasurements();
        this.showForm = false;
        this.newWeight = 0;
        this.newHeight = 0;
        this.newNotes = '';
        setTimeout(() => this.drawChart(), 50);
    }
}
