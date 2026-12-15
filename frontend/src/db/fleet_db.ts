import Dexie, { type EntityTable } from 'dexie';

export type ExpenseCategory = 'diesel' | 'toll' | 'parking' | 'other';
export type BillingMode = 'per_km' | 'day_rent' | 'custom_package';

export interface LocalTrip {
  id?: number;
  client_event_id: string;
  vehicle_id: string;
  customer_name: string;
  destination: string;
  calendar_event_id?: string;
  booking_id?: string;
  start_km: number;
  end_km?: number;
  total_km?: number;
  manual_total_km?: number;
  cash_received_inr: number;
  tolls_and_extras_inr: number;
  toll_amount_inr?: number;
  rto_amount_inr?: number;
  parking_amount_inr?: number;
  other_expenses_inr?: number;
  driver_bata_inr?: number;
  driver_username?: string;
  is_owner_driver?: boolean;
  billing_mode?: BillingMode;
  rate_per_km?: number;
  day_rent_rate?: number;
  num_days?: number;
  custom_total_rent?: number;
  include_toll_parking_in_bill?: boolean;
  advance_amount?: number;
  status: 'IN_PROGRESS' | 'COMPLETED';
  start_time: string;
  end_time?: string;
  created_at: string;
  synced: boolean;
}

export interface LocalTripExpense {
  id?: number;
  client_uuid: string;
  trip_id: string; // client_event_id of the trip
  category: ExpenseCategory;
  amount: number;
  liters?: number;
  note?: string;
  receipt_url?: string;
  logged_at: string;
  created_at: string;
  synced: boolean;
}

export interface LocalCalendarSlot {
  id: string;
  summary: string;
  customer_name: string;
  destination?: string;
  phone?: string;
  start_time: string;
  end_time: string;
  status: 'confirmed' | 'pending' | 'maintenance';
  color_id: string;
  billing_mode?: BillingMode;
  agreed_rate?: number;
  advance_amount?: number;
  cached_at: string;
}

export interface LocalFuelReceipt {
  id?: number;
  client_event_id: string;
  trip_id: string; // client_event_id of the trip
  amount_inr: number;
  liters?: number;
  receipt_image_data?: string; // compressed base64 or blob URL
  receipt_image_url?: string;
  recorded_at: string;
  created_at: string;
  synced: boolean;
}

export interface LocalSyncQueueItem {
  id?: number;
  client_event_id: string;
  event_type: 'TRIP_START' | 'FUEL_LOG' | 'TRIP_END' | 'EXPENSE_LOG';
  payload: Record<string, any>;
  recorded_at: string;
  retry_count: number;
  status: 'PENDING' | 'IN_FLIGHT' | 'FAILED';
  error_message?: string;
}

export class FleetOSDatabase extends Dexie {
  trips!: EntityTable<LocalTrip, 'id'>;
  fuel_receipts!: EntityTable<LocalFuelReceipt, 'id'>;
  trip_expenses!: EntityTable<LocalTripExpense, 'id'>;
  sync_queue!: EntityTable<LocalSyncQueueItem, 'id'>;
  calendarSlots!: EntityTable<LocalCalendarSlot, 'id'>;

  constructor() {
    super('FleetOS_Offline_DB');
    this.version(1).stores({
      trips: '++id, client_event_id, status, created_at, synced',
      fuel_receipts: '++id, client_event_id, trip_id, recorded_at, synced',
      sync_queue: '++id, client_event_id, event_type, status, retry_count',
    });
    this.version(2).stores({
      trips: '++id, client_event_id, status, created_at, synced, calendar_event_id',
      fuel_receipts: '++id, client_event_id, trip_id, recorded_at, synced',
      sync_queue: '++id, client_event_id, event_type, status, retry_count',
      calendarSlots: 'id, status, start_time, cached_at',
    });
    this.version(3).stores({
      trips: '++id, client_event_id, status, created_at, synced, calendar_event_id, booking_id',
      fuel_receipts: '++id, client_event_id, trip_id, recorded_at, synced',
      trip_expenses: '++id, client_uuid, trip_id, category, logged_at, synced',
      sync_queue: '++id, client_event_id, event_type, status, retry_count',
      calendarSlots: 'id, status, start_time, cached_at',
    });
  }
}

export const db = new FleetOSDatabase();
