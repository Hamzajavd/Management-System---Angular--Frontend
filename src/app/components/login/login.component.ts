import { Component, OnInit, signal, NgZone } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { SnackbarService } from '../../services/snackbar.service';
import { globalConstraint } from '../../globalConstraint';
import { jwtDecode } from 'jwt-decode';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatchService } from '../../services/match.service';
import { interval, Subscription } from 'rxjs';
// ... baki imports wahi rahen ge
import { OnDestroy } from '@angular/core'; // Ye add karein

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class loginComponent implements OnInit, OnDestroy { // OnDestroy implement karein

  loginForm: FormGroup = new FormGroup({});
  responseMessage: any;
  hide = signal(true);
  matchData = signal<any>(null);

  // Subscription ko class level par rakhein, constructor mein nahi
  private refreshSubscription?: Subscription;

  constructor(
    private ngZone:NgZone,
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private matchService: MatchService, // matchService sahi hai
    private snackbarService: SnackbarService
  ) { }

  ngOnInit(): void {
    this.loginForm = this.formBuilder.group({
      email: [null, [Validators.required, Validators.pattern(globalConstraint.emailRegex)]],
      password: [null, [Validators.required]]
    });

    // Scoreboard initialization
    this.matchUpdate();

    // Auto-refresh logic (30 seconds)
    this.refreshSubscription = interval(30000).subscribe(() => {
      this.matchUpdate();
    });
  }

  ngOnDestroy(): void {
    // Memory leak se bachne ke liye unsubscribe lazmi hai
    if (this.refreshSubscription) {
      this.refreshSubscription.unsubscribe();
    }
  }

  // ... loginSubmit aur matchUpdate functions wahi rahen ge jo aap ne likhe hain

  matchUpdate() {
    this.matchService.getLatestMatch().subscribe({
      next: (response: any) => {
        if (response) {
          this.matchData.set(Array.isArray(response) ? response[0] : response);
        }
      },
      error: (err) => {
        console.log("match data fetch error:", err);
        this.matchData.set(null);
      }
    })
  }

 loginSubmit() {
  if (this.loginForm.invalid) {
    this.snackbarService.openSnackBar("Please enter valid details", "error");
    return;
  }

  const formData = this.loginForm.value;
  const data = {
    email: formData.email.trim(),
    password: formData.password.trim()
  };

  this.authService.loginApi(data).subscribe({
    next: (response: any) => {
      // 📝 STEP 1: Pehle console mein dekhein response kya aa raha hai
      console.log("Full API Response:", response);

      if (response && response.token) {
        // 📝 STEP 2: Token aur Role save karein
        localStorage.setItem('token', response.token);
        
        try {
          const decode: any = jwtDecode(response.token);
          localStorage.setItem('role', decode.role);
          console.log("Token saved and decoded. Role:", decode.role);
        } catch (e) {
          console.error("Token decoding failed", e);
        }

        this.snackbarService.openSnackBar("Login Successful", "success");

        // 📝 STEP 3: Zone aur Chota sa delay (Assertion error se bachne ke liye)
        this.ngZone.run(() => {
          setTimeout(() => {
            this.router.navigate(['/dashboard']).then(nav => {
              console.log('Navigation Success?', nav);
            });
          }, 150);
        });
      } else {
        console.error("Token missing in response object!");
        this.snackbarService.openSnackBar("Server did not send a token", "error");
      }
    },
    error: (error) => {
      console.error("Login Error:", error);
      this.responseMessage = error.error?.message || globalConstraint.genericError;
      this.snackbarService.openSnackBar(this.responseMessage, "error");
    }
  });
}


}
