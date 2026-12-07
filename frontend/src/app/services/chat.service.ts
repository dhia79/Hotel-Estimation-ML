import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ChatService {
  constructor(private http: HttpClient) {}

  sendMessage(message: string, conversationId?: string) {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    const body: any = { message };
    if (conversationId) body.conversationId = conversationId;
    return this.http.post<any>('http://localhost:8081/api/chat', body, {
      headers,
    });
  }

  getAllConversations() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.get<any[]>(
      'http://localhost:8081/api/chat/conversations',
      { headers }
    );
  }

  getConversationMessages(conversationId: string) {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.get<any[]>(
      `http://localhost:8081/api/chat/messages/${conversationId}`,
      { headers }
    );
  }

  getMyConversations() {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    return this.http.get<any[]>(
      'http://localhost:8081/api/chat/my-conversations',
      { headers }
    );
  }

  // AJOUTE CETTE MÉTHODE :
  getConversation(conversationId: string) {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    // Ici, on attend un objet, pas un tableau !
    return this.http.get<any>(
      `http://localhost:8081/api/chat/conversation/${conversationId}`,
      { headers }
    );
  }
}
