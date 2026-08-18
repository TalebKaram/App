import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { EventService } from '../../services/event.service';
import { Event, EventStatus } from '../../models/event.model';

@Component({
  selector: 'app-event-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './event-form.component.html',
  styleUrl: './event-form.component.css'
})
export class EventFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly eventService = inject(EventService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  eventForm!: FormGroup;
  isEditMode = false;
  eventId: number | null = null;
  loading = false;
  error: string | null = null;

  readonly statusOptions = [
    { value: EventStatus.Upcoming, label: 'Upcoming' },
    { value: EventStatus.Attending, label: 'Attending' },
    { value: EventStatus.Maybe, label: 'Maybe' },
    { value: EventStatus.Declined, label: 'Declined' }
  ];

  ngOnInit(): void {
    this.eventForm = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(200)]],
      dateTime: ['', Validators.required],
      location: ['', [Validators.required, Validators.maxLength(200)]],
      description: ['', Validators.maxLength(1000)],
      status: [EventStatus.Upcoming, Validators.required]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.eventId = +id;
      this.loadEvent(+id);
    }
  }

  loadEvent(id: number): void {
    this.loading = true;
    this.eventService.getById(id).subscribe({
      next: (event) => {
        const dateTime = new Date(event.dateTime);
        const localDateTime = new Date(dateTime.getTime() - dateTime.getTimezoneOffset() * 60000)
          .toISOString()
          .slice(0, 16);

        this.eventForm.patchValue({
          title: event.title,
          dateTime: localDateTime,
          location: event.location,
          description: event.description,
          status: event.status
        });
        this.loading = false;
      },
      error: (err: any) => {
        this.error = 'Failed to load event. Please try again.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  onSubmit(): void {
    if (this.eventForm.invalid) {
      return;
    }

    this.loading = true;
    this.error = null;

    const formValue = this.eventForm.value;
    const event: Event = {
      id: this.eventId || 0,
      title: formValue.title,
      dateTime: new Date(formValue.dateTime).toISOString(),
      location: formValue.location,
      description: formValue.description || '',
      status: +formValue.status
    };

    if (this.isEditMode) {
      this.eventService.update(this.eventId!, event).subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: (err: any) => {
          this.error = 'Failed to update event. Please try again.';
          this.loading = false;
          console.error(err);
        }
      });
    } else {
      this.eventService.create(event).subscribe({
        next: () => {
          this.router.navigate(['/']);
        },
        error: (err: any) => {
          this.error = 'Failed to create event. Please try again.';
          this.loading = false;
          console.error(err);
        }
      });
    }
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}
