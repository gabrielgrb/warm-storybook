import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  navItems = [
    { path: '/', icon: 'auto_stories', label: 'The Cover' },
    { path: '/chronicle', icon: 'book_2', label: 'Chronicle' },
    { path: '/growth', icon: 'straighten', label: 'Growth' },
    { path: '/milestones', icon: 'photo_library', label: 'Gallery' }
  ];
}
