import { CommonModule } from '@angular/common'; // Contains standard Angular logic like @for loops and the 'async' pipe.
import { Component } from '@angular/core'; // The core tool used to define this class as an Angular UI component.

// ReactiveFormsModule: The "engine" that handles complex form tracking.
// FormBuilder: A "shorthand" helper to create the form structure without messy code.
// Validators: The "Security Guards" that check if the user left fields empty.
// FormArray: The specific tool needed to handle a LIST of items (like the Addresses).
import { ReactiveFormsModule, FormBuilder, Validators, FormArray } from '@angular/forms';

// Our "Messenger" that sends the new user's data to the Java API.
import { UserService } from '../user.service';

// Router: Used to redirect the user to a different page via code.
// RouterModule: Needed to allow [routerLink] to work inside the HTML template.
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-register',
  standalone: true,
  // We list these here so the HTML 'knows' how to use form tags and navigation.
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './user-register.html',
  styleUrl: './user-register.css',
})
export class UserRegisterComponent {

  // userForm: This is the main object that will hold all the data typed into the form.
  // Type 'any' is utilized here to streamline the implementation of nested FormArrays.
  userForm: any;

  // Dependency injection of required services for form construction and API communication.
  // This is like @Autowired in Spring
  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router
  ) {
    // Initialization of the reactive form model.
    // The structure is designed to match the 'User' entity in the Java backend. 
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      surname: ['', Validators.required],
      gender: ['MALE'],
      birthdate: ['', Validators.required],

      // FormArray containing two FormGroups. 
      // This structure ensures the emitted JSON contains a List of Address objects.
      addresses: this.fb.array([
        this.fb.group({ addressText: ['', Validators.required], addressType: ['HOME'] }),
        this.fb.group({ addressText: ['', Validators.required], addressType: ['WORK'] })
      ])
    });
  }

  // Getter: This is a helper method. It makes it easier for the HTML 
  // to "find" the addresses list inside the main form.
  get addressArray() {
    return this.userForm.get('addresses') as FormArray;
  }

  // onSubmit: Runs when you click the "Save" button.
  // Checks validity before invoking the createUser method in UserService.
  onSubmit() {
    if (this.userForm.valid) {
      // Pass the raw value of the form directly to the service.
      this.userService.createUser(this.userForm.value).subscribe({
        next: () => {
          alert('Saved!');
          // Navigate: Automatically take the user to the list page after saving.
          this.router.navigate(['/display']);
        },
        error: (err) => alert('Error saving user. Is the Backend running?')
      });
    }
  }
}
