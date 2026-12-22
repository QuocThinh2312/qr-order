import type { Table } from './table.types';

export interface GuestSession {
  sessionToken: string;
  isNew: boolean;
  session: Session;
  table: Table;
}

export interface Session {
  id: string;
  status: string;
  guestCount: number;
  customerName: string;
  note: string;
  openedAt: Date;
  closedAt: Date;
}
