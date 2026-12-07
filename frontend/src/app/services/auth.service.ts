import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:8081/api/auth';
  private currentUserSubject: BehaviorSubject<any>;
  public currentUser: Observable<any>;

  constructor(private http: HttpClient, private router: Router) {
    // Initialisation avec l'utilisateur stocké (s'il existe)
    this.currentUserSubject = new BehaviorSubject<any>(
      JSON.parse(localStorage.getItem('currentUser') || 'null')
    );
    this.currentUser = this.currentUserSubject.asObservable();
  }

  public get currentUserValue() {
    return this.currentUserSubject.value;
  }

  // Connexion
  signIn(credentials: { email: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, credentials).pipe(
      map((response) => {
        if (response && response.jwt) {
          // Stockage des informations utilisateur
          const userData = {
            token: response.jwt,
            userId: response.userId,
            userRole: response.userRole,
            email: credentials.email,
          };

          localStorage.setItem('currentUser', JSON.stringify(userData));
          this.currentUserSubject.next(userData);
        }
        return response;
      }),
      catchError(this.handleError)
    );
  }

  // Inscription
  signUp(user: { email: string; password: string }): Observable<any> {
    return this.http
      .post(`${this.apiUrl}/signup`, user)
      .pipe(catchError(this.handleError));
  }

  logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }
  getToken(): string | null {
    const currentUser = this.currentUserValue;
    return currentUser?.token || null;
  }

  // Vérification si l'utilisateur est connecté
  isLoggedIn(): boolean {
    return !!this.currentUserValue;
  }

  // Récupération du rôle utilisateur
  getUserRole(): string | null {
    const currentUser = this.currentUserValue;
    return currentUser?.userRole || null;
  }

  // Récupération de l'ID utilisateur
  getUserId(): string | null {
    const currentUser = this.currentUserValue;
    return currentUser?.userId || null;
  }

  // Gestion des erreurs améliorée
  private handleError(error: any) {
    let errorMessage = 'An unknown error occurred!';

    if (error.error instanceof ErrorEvent) {
      // Erreur côté client
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Erreur côté serveur
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;

      // Messages d'erreur spécifiques
      if (error.status === 401) {
        errorMessage = 'Email ou mot de passe incorrect';
      } else if (error.status === 400) {
        errorMessage = error.error.message || 'Requête invalide';
      } else if (error.status === 404) {
        errorMessage = 'Ressource non trouvée';
      } else if (error.status >= 500) {
        errorMessage = 'Erreur serveur - Veuillez réessayer plus tard';
      }
    }

    console.error('Authentication error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
