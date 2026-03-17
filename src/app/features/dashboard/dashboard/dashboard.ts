import { Component } from '@angular/core';
import { Api } from '../../../core/services/api';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <h1>Dashboard</h1>
    <button (click)="loadUsers()">Load Users</button>

    <ul>
      @for (user of users; track user.name) {
        <li>{{ user.name }}</li>
      }
    </ul>
  `
})
export class Dashboard {

   users: any[] = [];

  constructor(private api: Api) {}

  loadUsers() {
    this.api.getUsers().subscribe((data: any) => {
      this.users = data;
    });
  }
}
