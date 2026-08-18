import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { EventService } from '../../services/event.service';
import { Event, EventStatus } from '../../models/event.model';
import { EventFilterComponent } from '../event-filter/event-filter.component';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [CommonModule, RouterModule, EventFilterComponent],
  templateUrl: './event-list.component.html',
  styleUrl: './event-list.component.css'
})
export class EventListComponent implements OnInit {
  private readonly eventService = inject(EventService);
  private readonly router = inject(Router);

  events: Event[] = [];
  loading = false;
  error: string | null = null;

  ngOnInit(): void {
    this.loadEvents();
  }

  loadEvents(filters?: {
    title?: string;
    startDate?: Date;
    endDate?: Date;
    location?: string;
    status?: EventStatus;
  }): void {
    this.loading = true;
    this.error = null;

    const observable = filters
      ? this.eventService.search(filters)
      : this.eventService.getAll();

    observable.subscribe({
      next: (events) => {
        this.events = events;
        this.loading = false;
      },
      error: (err: any) => {
        this.error = 'Failed to load events. Please try again.';
        this.loading = false;
        console.error(err);
      }
    });
  }

  onFilterChange(filters: {
    title?: string;
    startDate?: Date;
    endDate?: Date;
    location?: string;
    status?: EventStatus;
  }): void {
    this.loadEvents(filters);
  }

  deleteEvent(id: number): void {
    if (!confirm('Are you sure you want to delete this event?')) {
      return;
    }

    this.eventService.delete(id).subscribe({
      next: () => {
        this.loadEvents();
      },
      error: (err: any) => {
        this.error = 'Failed to delete event. Please try again.';
        console.error(err);
      }
    });
  }

  getStatusClass(status: EventStatus): string {
    switch (status) {
      case EventStatus.Upcoming:
        return 'status-upcoming';
      case EventStatus.Attending:
        return 'status-attending';
      case EventStatus.Maybe:
        return 'status-maybe';
      case EventStatus.Declined:
        return 'status-declined';
      default:
        return '';
    }
  }

  getStatusLabel(status: EventStatus): string {
    switch (status) {
      case EventStatus.Upcoming:
        return 'Upcoming';
      case EventStatus.Attending:
        return 'Attending';
      case EventStatus.Maybe:
        return 'Maybe';
      case EventStatus.Declined:
        return 'Declined';
      default:
        return '';
    }
  }

  formatDateTime(dateTime: string): string {
    return new Date(dateTime).toLocaleString();
  }
}
