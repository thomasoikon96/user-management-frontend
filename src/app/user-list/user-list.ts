import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../user.service';
import { User } from '../user';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css',
})
export class UserListComponent {
  // "Fetch from Java" logic
  private userService = inject(UserService);

  // hold the stream of data from java
  users$ = this.userService.getUsers();

  // Delete logic
  deleteUser(id: number | undefined){
    // If the id is missing, don't do anything
    if(id == undefined) return;

    // Ask for confirmation
    if(confirm('Are you sure you want to delete this user?')){
      
      // Tell the Service to talk to java
      this.userService.deleteUser(id).subscribe({
        next: () => {
          // Refresh: This is the most important part
          // Re-assign users$ to a new call so the HTML updates.
          this.users$ = this.userService.getUsers();
          alert('User deleted successfully!');
        },
        error: (err) => {
          alert('Error deleting user.')
        }
      })
    }
  }
}
