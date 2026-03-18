import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  isDarkMode = signal<boolean>(this.loadInitialTheme());

  constructor() {
    // Explicitly update the document body whenever theme changes
    effect(() => {
      const isDark = this.isDarkMode();
      if (isDark) {
        document.body.classList.add('dark-theme');
      } else {
        document.body.classList.remove('dark-theme');
      }
      localStorage.setItem('khurki-theme', isDark ? 'dark' : 'light');
    });
  }

  toggleTheme() {
    this.isDarkMode.set(!this.isDarkMode());
  }

  private loadInitialTheme(): boolean {
    const saved = localStorage.getItem('khurki-theme');
    if (saved) {
      return saved === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
}
