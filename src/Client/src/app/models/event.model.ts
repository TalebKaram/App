export interface Event {
  id: number;
  title: string;
  dateTime: string;
  location: string;
  description: string;
  status: EventStatus;
}

export enum EventStatus {
  Upcoming = 0,
  Attending = 1,
  Maybe = 2,
  Declined = 3
}
