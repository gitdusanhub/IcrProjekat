import { Component } from '@angular/core';
import { ChatbotService } from '../../services/chatbot.service';

@Component({
  selector: 'app-chat',
  standalone: false,
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css']
})
export class ChatComponent {
  messages: { text: string; sender: string }[] = [];
  userMessage: string = '';

  constructor(private chatbotService: ChatbotService) {}

  sendMessage() {
    if (!this.userMessage.trim()) return;


    this.messages.push({ text: this.userMessage, sender: 'user' });


    this.chatbotService.sendMessage(this.userMessage).subscribe(response => {
      console.log('API Response:', response);


      const messages = Array.isArray(response) ? response : [response];

      messages.forEach((msg: any) => {
        if (msg.text) {
          this.messages.push({ text: msg.text, sender: 'bot' });
        }
      });
    }, error => {
      console.error('Error sending message:', error);
    });

    this.userMessage = '';
  }
}
