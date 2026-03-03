import { Component } from '@angular/core';
import { Boton } from "./components/boton/boton";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [Boton]
})
export class App {
}
