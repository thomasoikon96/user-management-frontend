// These are testing tools provided by Angular.
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeComponent } from './home';

describe('Home', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  // This runs before every test to set up a "fake" environment for the component.
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
    }).compileComponents();

    // fixture: This is like a wrapper around the component that lets us 
    // interact with the HTML during a test.
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  // This is the actual test. It literally just checks: "Does this component exist?"
  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
