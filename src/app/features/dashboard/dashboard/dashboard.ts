import { Component } from '@angular/core';
import { Api } from '../../../core/services/api';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <h1>Dashboard</h1>
    <button (click)="loadUsers()">Load Users</button>

    <ul>
      <li *ngFor="let user of users">{{ user.name }}</li>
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
