import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { App } from './app';
import { AppRoutingModule } from './app-routing-module';
import { Usuarios } from './usuarios/usuarios';

@NgModule({
  declarations: [
    App,
    Usuarios,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule, // para peticiones HTTP
    FormsModule      // para usar ngModel en el formulario
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }

