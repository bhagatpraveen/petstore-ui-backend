import { Component, Inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  MAT_SNACK_BAR_DATA, 
  MatSnackBarRef,
  MatSnackBarModule 
} from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { trigger, state, style, transition, animate } from '@angular/animations';
//import { SnackbarData } from './snackbar-data.interface';

export interface SnackbarData {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  action?: string;
  icon?: string;
  duration?: number;
}

@Component({
  selector: 'app-custom-snackbar',
  standalone: true,
  imports: [
    CommonModule,
    MatSnackBarModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatTooltipModule
  ],
  templateUrl: './custom-snackbar.component.html',
  styleUrls: ['./custom-snackbar.component.scss'],
  animations: [
    trigger('slideInOut', [
      transition(':enter', [
        style({ transform: 'translateY(-100%)', opacity: 0 }),
        animate('300ms ease-out', style({ transform: 'translateY(0)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('200ms ease-in', style({ transform: 'translateY(-100%)', opacity: 0 }))
      ])
    ])
  ]
})
export class CustomSnackbarComponent implements OnInit, OnDestroy {
  // Progress bar properties
  progressValue = 100;
  showProgress = true;
  progressInterval: any;
  startTime: number = 0;
  elapsedTime: number = 0;
  remainingTime: number = 0;

  // Color mapping for different types
  private readonly colorMap: Record<string, string> = {
    success: '#4caf50',
    error: '#f44336',
    warning: '#ff9800',
    info: '#2196f3'
  };

  private readonly iconMap: Record<string, string> = {
    success: 'check_circle',
    error: 'error',
    warning: 'warning',
    info: 'info'
  };

  private readonly progressBackgroundMap: Record<string, string> = {
    success: 'rgba(76, 175, 80, 0.3)',
    error: 'rgba(244, 67, 54, 0.3)',
    warning: 'rgba(255, 152, 0, 0.3)',
    info: 'rgba(33, 150, 243, 0.3)'
  };

  constructor(
    @Inject(MAT_SNACK_BAR_DATA) public data: SnackbarData,
    private snackBarRef: MatSnackBarRef<CustomSnackbarComponent>
  ) {}

  ngOnInit(): void {
    if (this.data.duration) {
      this.startProgressBar();
    }
  }

  ngOnDestroy(): void {
    this.clearProgressInterval();
  }

  /**
   * Get the appropriate icon color based on snackbar type
   */
  get iconColor(): string {
    return this.colorMap[this.data.type] || '#ffffff';
  }

  /**
   * Get the progress bar background color
   */
  get progressBackground(): string {
    return this.progressBackgroundMap[this.data.type] || 'rgba(255, 255, 255, 0.3)';
  }

  /**
   * Get default icon if none provided
   */
  getDefaultIcon(): string {
    return this.data.icon || this.iconMap[this.data.type] || 'notifications';
  }

  /**
   * Start the progress bar animation
   */
  private startProgressBar(): void {
    if (!this.data.duration) return;
    
    this.startTime = Date.now();
    const duration = this.data.duration;
    const interval = 50; // Update every 50ms
    const steps = duration / interval;
    const decrement = 100 / steps;

    this.progressInterval = setInterval(() => {
      this.elapsedTime = Date.now() - this.startTime;
      this.remainingTime = Math.max(0, duration - this.elapsedTime);
      this.progressValue = (this.remainingTime / duration) * 100;
      
      if (this.remainingTime <= 0) {
        this.dismiss();
      }
    }, interval);
  }

  /**
   * Clear the progress interval
   */
  private clearProgressInterval(): void {
    if (this.progressInterval) {
      clearInterval(this.progressInterval);
      this.progressInterval = null;
    }
  }

  /**
   * Dismiss the snackbar
   */
  dismiss(): void {
    this.clearProgressInterval();
    this.snackBarRef.dismiss();
  }

  /**
   * Pause progress bar (useful for hover effects)
   */
  pauseProgress(): void {
    if (this.progressInterval) {
      this.clearProgressInterval();
    }
  }

  /**
   * Resume progress bar
   */
  resumeProgress(): void {
    if (this.data.duration && this.remainingTime > 0) {
      this.startTime = Date.now() - (this.data.duration - this.remainingTime);
      this.startProgressBar();
    }
  }
}