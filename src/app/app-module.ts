import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Layout } from './layout/layout';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { Loading } from './layout/loading/loading';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { httpInterceptor } from './interceptors/http-interceptor';

@NgModule({
  declarations: [App, Layout, Loading],
  imports: [BrowserModule, AppRoutingModule, NgbModule, FontAwesomeModule],
  providers: [
    provideHttpClient(withFetch(), withInterceptors([httpInterceptor])),
    provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
