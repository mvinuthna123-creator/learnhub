import { Injectable, signal } from '@angular/core';
import { Enrollment } from './models';

export type LastEnrollment = Enrollment & { courseTitle: string };

@Injectable({ providedIn: 'root' })
export class EnrollmentState {
  last = signal<LastEnrollment | null>(null);
}
