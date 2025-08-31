// src/types/meeting.ts
export interface Meeting {
  id: string;
  title: string;
  start: Date;
  end: Date;
  type: 'video' | 'phone' | 'in-store';
}