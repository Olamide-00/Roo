// types/meetup.types.ts
// Shared interfaces for all meetup components

export interface MeetupEvent {
  id: string;
  title: string;
  location: string;
  date: string;
  time: string;
  image: any;
  isPrivate: boolean;
  attendees: number;
}
