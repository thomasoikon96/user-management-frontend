// Component: The tool that lets me create a UI element (The "Stamp" for the page).
// inject: "grab" tools (like my UserService) without using a constructor.
import { Component, inject } from '@angular/core'; 

// CommonModule: Contains essential Angular "grammar" like the 'async' pipe and '@for' loops.
import { CommonModule } from '@angular/common';

// The "Messenger" that knows how to talk to java.
import { UserService } from '../user.service'; 

// The "Blueprint" interface that defines what a User object looks like.
import { User } from '../user';

// Needed so we can use "routerLink" in our HTML to navigate back home.
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-list', // The custom HTML tag name (<app-user-list></app-user-list>).
  standalone: true, // This component is self-contained
  imports: [CommonModule, RouterModule], // We list our imports here so the HTML template can actually use them.
  templateUrl: './user-list.html', // The face (HTML)
  styleUrl: './user-list.css', // The Makeup/Style (CSS)
})
export class UserListComponent {
  // We inject the service so this component can "talk" to the backend.
  private userService = inject(UserService);

  // Explicitly telling TypeScript: "This variable IS a stream of User arrays"
  users$ = this.userService.getUsers();

  // deleteUser: The logic to remove a user from the database.
  deleteUser(id: User['id']){
    // If the id is missing, don't do anything
    if(id === undefined) return;

    // Ask for confirmation to make sure the user didn't misclick.
    if(confirm('Are you sure you want to delete this user?')){
      
      // We call the delete method in the service and 'subscribe' (start the request).
      this.userService.deleteUser(id).subscribe({
        next: () => {
          // Once Java confirms the delete was successful (Status 204), 
          // we re-assign users$ to fetch the fresh list. 
          // The HTML updates automatically because of the 'async' pipe.
          this.users$ = this.userService.getUsers();
          alert('User deleted successfully!');
        },
        error: (err) => {
          // If something goes wrong (e.g., Database is down), we show an error.
          alert('Error deleting user.')
        }
      })
    }
  }
}