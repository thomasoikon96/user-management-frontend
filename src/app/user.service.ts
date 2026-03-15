// This file is the only place that talks to my backend

import { Injectable, inject } from '@angular/core'; // Tools to make this a "Service".
import { HttpClient } from '@angular/common/http'; // The tool that sends the web requests.
import { Observable } from 'rxjs'; // The "stream" of data.
import { User } from './user'; // This imports the Blueprint I made previously in user.ts file.

@Injectable({providedIn: 'root' }) // This is like @Service in Spring. It lives as long as the app is open. It makes the service "Global".
export class UserService {
    // Create a private variable 'http' and inject the HTTPClient tool into it.
    private http = inject(HttpClient); 

    // Define the "Base URL" where my Spring Boot app is listening.
    private apiUrl = 'http://localhost:8080/api/users'; 

    // GET Request: Fetchrd all users.
    getUsers(): Observable<User[]> {
        // We tell the http tool: "Go to this URL and expect back an Array of Users."
        return this.http.get<User[]>(this.apiUrl);
    }

    // POST Request: Sends a user to Java.
    createUser(user: User): Observable<User> {
        // Sends the User object to my body of the request (@PostMapping in Java)
        return this.http.post<User>(this.apiUrl, user);
    }

    // DELETE Request: Removes a user by ID.
    deleteUser(id: number): Observable<void> { 
        //<void> -> Tells Angular: "Don't look for data in the response body. 
        // Just tell me if the request was successful (Status 200-299)."
        // The `${}` syntax inserts the ID number into the URL string.
        // It becomes: http://localhost:8080/api/users/5
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
}



// We use Observables because the internet is slow. If we used a regular function, 
// the whole browser would "freeze" while waiting for Java to respond. 
// An Observable says: "I’ve started the request. You keep doing your work, and I'll shout when the data arrives."