import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from '../common/services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
      return false;
    }

    // Check for required role
    const requiredRole = route.data['role'];
    if (requiredRole && !this.checkRole(requiredRole)) {
      alert('Access denied. Admin role required.');
      this.router.navigate(['/']);
      return false;
    }

    return true;
  }

  private checkRole(role: string): boolean {
    const user = this.authService.getUser();
    return user?.role === role;
  }
}

