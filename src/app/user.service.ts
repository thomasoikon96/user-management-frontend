import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from './user'; // This imports the Blueprint I made previously in user.ts file

@Injectable({providedIn: 'root' }) // This is like @Service in Spring. It lives as long as the app is open.
export class UserService {
    // 1. Inject the HTTP tool (like @Autowired)
    private http = inject(HttpClient); 

    // 2. Define the "Base URL" of my Spring Boot app
    private apiUrl = 'http://localhost:8080/api/users'; 

    // 3. The "Fetch" method (GET)
    getUsers(): Observable<User[]> {
        // Returns a stream of data that will eventually be an array of Users
        return this.http.get<User[]>(this.apiUrl);
    }

    // 4. The "Save" method (POST)
    createUser(user: User): Observable<User> {
        // Sends the User object to your @PostMapping in Java
        return this.http.post<User>(this.apiUrl, user);
    }

    // 5. The "Delete" method (DELETE)
    deleteUser(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}