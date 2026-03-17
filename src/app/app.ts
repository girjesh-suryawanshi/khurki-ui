import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { keycloakService } from './core/services/keycloak-service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  constructor() {}
  ngOnInit(): void {
    // this.test();
    throw new Error('Method not implemented.');
  }
  protected readonly title = signal('khurki-ui');

public test(){
  console.log("Getting user details");
  console.log(keycloakService.getToken())
}
}
 