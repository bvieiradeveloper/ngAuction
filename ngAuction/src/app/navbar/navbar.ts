import { Component } from '@angular/core';
import { NgbCollapse } from '@ng-bootstrap/ng-bootstrap';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'nga-navbar',
  standalone: true,
  imports: [NgbCollapse, RouterLink],
  templateUrl: './navbar.html'
})
export class Navbar {
  isMenuCollapsed = true;
}
