import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from "./navbar/navbar";
import { Footerr } from "./footerr/footerr";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Footerr],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('prj2');
}
