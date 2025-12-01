import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  text = " Warning: Be aware Of Online Scams";
  textArray: string[] = [];
  selectedLocation: string = 'Select Location';
  locations: string[] = ['Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad'];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.animateText();
  }

  animateText(): void {
    let index = 0;
    this.textArray = []; // Clear previous text to avoid duplication
  
    const interval = setInterval(() => {
      if (index < this.text.length) {
        this.textArray.push(this.text[index]); 
        index++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          this.textArray = []; // Clear before restarting
          this.animateText();
        }, 2000); // Small delay before restarting
      }
    }, 500); // Adjusted to 0.5s delay for smoother animation
  }
  

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  logout(): void {
    this.authService.logout();
  }

  onLocationSelect(location: string): void {
    this.selectedLocation = location;
  }

  selectRandomLocation(): void {
    const randomIndex = Math.floor(Math.random() * this.locations.length);
    this.selectedLocation = this.locations[randomIndex];
  }
}
