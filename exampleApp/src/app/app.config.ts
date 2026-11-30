import {
  ApplicationConfig,
  ErrorHandler,
  provideBrowserGlobalErrorListeners
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { Model } from './model/repository.model';
import { provideHttpClient } from '@angular/common/http';
import { REST_URL, RestDataSource } from './model/rest.datasource';
import { MessageErrorHandler } from './messages/error-handler';

export const appConfig: ApplicationConfig = {
  providers: [
    // [HTTP REST - CONFIGURACION] Conecta Angular con json-server en el puerto 3500.
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    Model,
    RestDataSource,
    { provide: REST_URL, useValue: 'http://localhost:3500/products' },
    { provide: ErrorHandler, useClass: MessageErrorHandler }
  ],
};
