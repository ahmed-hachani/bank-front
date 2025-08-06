import { Component, ElementRef, ViewChild, AfterViewChecked, Inject, PLATFORM_ID, OnDestroy } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent implements AfterViewChecked, OnDestroy {
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;

  isOpen = false;
  isTyping = false;
  unreadCount = 0;
  userInput = '';
  isMobile = false;
  
  messages: Message[] = [
    {
      sender: 'bot',
      text: 'Bonjour ! Comment pouvons-nous vous aider aujourd\'hui ?',
      timestamp: new Date(),
      read: true
    }
  ];

  private resizeListener?: () => void;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.initializeBrowserFeatures();
    }
  }

  private initializeBrowserFeatures(): void {
    this.checkIfMobile();
    this.resizeListener = () => this.checkIfMobile();
    window.addEventListener('resize', this.resizeListener);
  }

  private checkIfMobile(): void {
    this.isMobile = window.innerWidth <= 768;
  }

  toggleChat(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      this.unreadCount = 0;
      this.markMessagesAsRead();
      this.focusInputIfMobile();
    }
  }

  private focusInputIfMobile(): void {
    if (this.isMobile && isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        const input = document.querySelector('.chat-input input') as HTMLElement;
        input?.focus();
      }, 300);
    }
  }

  closeChat(): void {
    this.isOpen = false;
  }

  sendMessage(): void {
    if (!this.userInput.trim()) return;
    
    this.messages.push({ 
      sender: 'user', 
      text: this.userInput,
      timestamp: new Date(),
      read: false
    });
    
    this.userInput = '';
    this.simulateBotResponse();
  }

  private simulateBotResponse(): void {
    this.isTyping = true;
    
    setTimeout(() => {
      this.isTyping = false;
      this.messages.push({
        sender: 'bot',
        text: 'Votre message a bien été reçu. Un conseiller vous répondra rapidement.',
        timestamp: new Date(),
        read: true
      });
      
      if (!this.isOpen) {
        this.unreadCount++;
      }
    }, 1000 + Math.random() * 2000);
  }

  formatTime(date: Date): string {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  private scrollToBottom(): void {
    try {
      if (this.messagesContainer?.nativeElement) {
        this.messagesContainer.nativeElement.scrollTop = this.messagesContainer.nativeElement.scrollHeight;
      }
    } catch(err) { 
      console.error('Scroll error:', err); 
    }
  }

  private markMessagesAsRead(): void {
    this.messages.forEach(msg => {
      if (msg.sender === 'user') {
        msg.read = true;
      }
    });
  }

  ngOnDestroy(): void {
    if (isPlatformBrowser(this.platformId) && this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
    }
  }
}

interface Message {
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
  read: boolean;
}