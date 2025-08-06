import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../pages/home/header/header.component';
import { FooterComponent } from '../pages/home/footer/footer.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { ChatbotComponent } from "../chatbot/chatbot.component"; // Adjust path as needed

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, SidebarComponent, ChatbotComponent],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css']
})
export class MainLayoutComponent {}
