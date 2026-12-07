import { Component, OnInit } from '@angular/core';
import { ChatService } from '../services/chat.service';

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css'],
})
export class ChatbotComponent implements OnInit {
  messages: { sender: string; text: string }[] = [];
  userMessage: string = '';
  loading: boolean = false;
  error: string | null = null;
  selectedConversationId: string | null = null;
  conversations: any[] = [];

  constructor(private chatService: ChatService) {}

  ngOnInit(): void {
    this.loadMyConversations();
  }

  loadMyConversations(): void {
    this.chatService.getMyConversations().subscribe({
      next: (data) => {
        this.conversations = data;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des conversations', err);
      },
    });
  }

  getSelectedConversation() {
    return this.conversations.find(
      (conv) => conv.conversationId === this.selectedConversationId
    );
  }

  selectConversation(conversation: any): void {
    this.selectedConversationId =
      conversation.conversationId || conversation.id;
    if (!this.selectedConversationId) return;
    this.chatService.getConversation(this.selectedConversationId).subscribe({
      next: (conv) => {
        this.messages = conv.messages.map((m: any) => ({
          sender: m.sender,
          text: m.content,
        }));
      },
      error: (err) => {
        console.error('Erreur lors du chargement de la conversation', err);
      },
    });
  }

  sendMessage(): void {
    if (!this.userMessage.trim()) return;

    const userText = this.userMessage;
    this.messages.push({ sender: 'You', text: userText });
    this.userMessage = '';
    this.loading = true;

    this.chatService
      .sendMessage(userText, this.selectedConversationId || undefined)
      .subscribe({
        next: (res) => {
          this.messages.push({ sender: 'Bot', text: res.botReply });
          if (!this.selectedConversationId && res.conversationId) {
            this.selectedConversationId = res.conversationId;
            this.loadMyConversations();
          }
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Erreur lors de l’envoi du message';
          console.error(err);
          this.loading = false;
        },
      });
  }
}
