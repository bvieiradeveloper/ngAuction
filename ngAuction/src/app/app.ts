import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from './footer/footer';
import { Navbar } from './navbar/navbar';
import { Search } from './search/search';
@Component({
  selector: 'nga-root',
  imports: [
    RouterOutlet,
    Footer,
    Navbar,
    Search],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ngAuction');
}
