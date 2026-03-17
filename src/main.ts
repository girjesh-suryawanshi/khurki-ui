import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { keycloakService } from './app/core/services/keycloak-service';

keycloakService.init().then(() => {
  bootstrapApplication(App, appConfig)
    .catch((err) => console.error(err));
});