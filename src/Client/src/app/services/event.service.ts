import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Event, EventStatus } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private readonly http = inject(HttpClient);

  getAll(): Observable<Event[]> {
    return this.http.get<Event[]>('/api/events');
  }

  getById(id: number): Observable<Event> {
    return this.http.get<Event>(`/api/events/${id}`);
  }

  create(event: Event): Observable<Event> {
    return this.http.post<Event>('/api/events', event);
  }

  update(id: number, event: Event): Observable<void> {
    return this.http.put<void>(`/api/events/${id}`, event);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`/api/events/${id}`);
  }

  search(filters: {
    title?: string;
    startDate?: Date;
    endDate?: Date;
    location?: string;
    status?: EventStatus;
  }): Observable<Event[]> {
    let params = new HttpParams();

    if (filters.title) {
      params = params.set('title', filters.title);
    }

    if (filters.startDate) {
      params = params.set('startDate', filters.startDate.toISOString());
    }

    if (filters.endDate) {
      params = params.set('endDate', filters.endDate.toISOString());
    }

    if (filters.location) {
      params = params.set('location', filters.location);
    }

    if (filters.status !== undefined) {
      params = params.set('status', filters.status.toString());
    }

    return this.http.get<Event[]>('/api/events', { params });
  }
}
