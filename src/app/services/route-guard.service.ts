import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from './auth.service';
import { SnackbarService } from './snackbar.service';

export const RouteGuardService: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const snackbar = inject(SnackbarService);

  const expectedRoleArray = route.data['expectedRole'] as string[];
  const userRole = localStorage.getItem('role');
  const token = localStorage.getItem('token');

  // Logic: Check if token exists first (to handle refreshes)
  if (token && userRole) {
    // Agar roles defined nahi hain toh allow karein
    if (!expectedRoleArray || expectedRoleArray.length === 0) return true;

    // Role check
    if (expectedRoleArray.includes(userRole)) {
      return true;
    } else {
      snackbar.openSnackBar("Access Denied: Role Mismatch", "error");
      router.navigate(['/dashboard']);
      return false;
    }
  }

  // Not logged in
  localStorage.clear();
  router.navigate(['/']); // Redirect to login
  return false;
};