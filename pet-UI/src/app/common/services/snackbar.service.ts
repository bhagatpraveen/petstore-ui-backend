import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';
import { ComponentType } from '@angular/cdk/overlay';
import { CustomSnackbarComponent } from '../components/custom-snackbar/custom-snackbar.component'

export interface SnackbarData {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
  action?: string;
  icon?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {
  private defaultConfig: MatSnackBarConfig = {
    horizontalPosition: 'center',
    verticalPosition: 'bottom',
    duration: 5000,
    panelClass: ['custom-snackbar']
  };

  constructor(private snackBar: MatSnackBar) {}

  /**
   * Show a custom snackbar with icon and styling
   */
  show(data: SnackbarData) {
    const config: MatSnackBarConfig = {
      ...this.defaultConfig,
      data: data,
      panelClass: [`${data.type}-snackbar`, 'custom-snackbar'],
      duration: data.duration || this.defaultConfig.duration
    };
  
    return this.snackBar.openFromComponent(CustomSnackbarComponent, config);
  }
  

  /**
   * Show success message
   */
  success(message: string, duration: number = 3000, action: string = 'Close'): void {
    this.show({
      message,
      type: 'success',
      duration,
      action,
      icon: 'check_circle'
    });
  }

  /**
   * Show error message
   */
  error(message: string, duration: number = 5000, action: string = 'Close'): void {
    this.show({
      message,
      type: 'error',
      duration,
      action,
      icon: 'error_outline'
    });
  }

  /**
   * Show warning message
   */
  warning(message: string, duration: number = 4000, action: string = 'Close'): void {
    this.show({
      message,
      type: 'warning',
      duration,
      action,
      icon: 'warning_amber'
    });
  }

  /**
   * Show info message
   */
  info(message: string, duration: number = 4000, action: string = 'Close'): void {
    this.show({
      message,
      type: 'info',
      duration,
      action,
      icon: 'info'
    });
  }

  confirm(message: string, action: string = 'DELETE', duration: number = 5000) {
    return this.show({
      message,
      type: 'warning',
      duration,
      action,
      icon: 'help_outline'
    });
  }
  
  

  /**
   * Show a simple snackbar with default styling
   */
  showSimple(message: string, action: string = 'Close', duration: number = 3000): void {
    this.snackBar.open(message, action, {
      duration,
      horizontalPosition: 'center',
      verticalPosition: 'bottom'
    });
  }

  /**
   * Dismiss currently showing snackbar
   */
  dismiss(): void {
    this.snackBar.dismiss();
  }
}