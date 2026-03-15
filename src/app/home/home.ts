// We import the 'Component' tool so we can tell Angular "This class is a component."
import { Component } from '@angular/core';

// We import 'RouterModule'. This is the toolbelt that contains 'routerLink'.
// Without this, the HTML wouldn't know how to navigate when Is click the buttons.
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home', // selector: The name of the HTML tag I would use to embed this.
  standalone: true, // This means this component is independent and doesn't need a 'Module' file to work.
  imports: [RouterModule], // We "invite" RouterModule here so the HTML template can use its features.
  templateUrl: './home.html', // templateUrl: Points to the HTML "skin" of this component.
  styleUrl: './home.css', // styleUrl: Points to the CSS "clothing" of this component.
})
export class HomeComponent {} //We export the class so other files can import and use it.
