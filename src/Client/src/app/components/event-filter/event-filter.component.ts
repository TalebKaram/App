import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EventStatus } from '../../models/event.model';

@Component({
  selector: 'app-event-filter',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './event-filter.component.html',
  styleUrl: './event-filter.component.css'
})
export class EventFilterComponent {
  filterChange = output<{
    title?: string;
    startDate?: Date;
    endDate?: Date;
    location?: string;
    status?: EventStatus;
  }>();

  title = '';
  startDate = '';
  endDate = '';
  location = '';
  status: EventStatus | '' = '';

  readonly statusOptions = [
    { value: EventStatus.Upcoming, label: 'Upcoming' },
    { value: EventStatus.Attending, label: 'Attending' },
    { value: EventStatus.Maybe, label: 'Maybe' },
    { value: EventStatus.Declined, label: 'Declined' }
  ];

  applyFilter(): void {
    this.filterChange.emit({
      title: this.title || undefined,
      startDate: this.startDate ? new Date(this.startDate) : undefined,
      endDate: this.endDate ? new Date(this.endDate) : undefined,
      location: this.location || undefined,
      status: this.status !== '' ? this.status as EventStatus : undefined
    });
  }

  clearFilter(): void {
    this.title = '';
    this.startDate = '';
    this.endDate = '';
    this.location = '';
    this.status = '';
    this.filterChange.emit({});
  }
}
