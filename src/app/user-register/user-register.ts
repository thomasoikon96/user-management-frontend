import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormArray } from '@angular/forms';
import { UserService } from '../user.service';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-user-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './user-register.html',
  styleUrl: './user-register.css',
})
export class UserRegisterComponent {
  // Form logic

  userForm: any;

  // This is like @Autowired in Spring
  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router
  ) {
    // Define the form structure
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      surname: ['', Validators.required],
      gender: ['MALE'],
      birthdate: ['', Validators.required],
      addresses: this.fb.array([
        this.fb.group({ addressText: ['', Validators.required], addressType: ['HOME'] }),
        this.fb.group({ addressText: ['', Validators.required], addressType: ['WORK'] })
      ])
    });
  }

  get addressArray() {
    return this.userForm.get('addresses') as FormArray;
  }

  onSubmit() {
    if (this.userForm.valid) {
      this.userService.createUser(this.userForm.value).subscribe({
        next: () => {
          alert('Saved!');
          this.router.navigate(['/display']);
        },
        error: (err) => alert('Error saving user. Is the Backend running?')
      });
    }
  }
}
