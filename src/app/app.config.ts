// ApplicationConfig: The main 'type' that defines how the whole Angular app is set up.
// provideBrowserGlobalErrorListeners: A tool that listens for 'crashes' or errors 
// in the browser and lets me handle them (like showing a 'Something went wrong' message).
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router'; // Enables page switching.
import { provideHttpClient } from '@angular/common/http'; // Enables the Service's web calls.
import { routes } from './app.routes'; // Imports our map of pages.

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes), // Telling angular, here is the map of my pages.
    provideHttpClient() // Telling angular to allow my services to use the interntet.
  ]
};
