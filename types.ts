
export enum RoomStatus {
  EA = 'EA',       // Expected Arrival (Empty/Available)
  VR = 'VR',       // Vacant Ready
  VD = 'VD',       // Vacant Dirty
  VC = 'VC',       // Vacant Clean
  OOO = 'OOO',     // Out of Order
  OD = 'OD',       // Occupied Dirty
  OC = 'OC',       // Occupied Clean
  O = 'O',         // Occupied
  SU = 'SU',       // Stayover / Self Use
  VD_EA = 'VD/EA'  // Dirty + Booking
}

export type RoomCategory = 'Standard' | 'Deluxe' | 'Suite' | 'Penthouse';

export interface Facilities {
  sheet: number;
  duvet: number;
  pillowCase: number;
  towel: number;
  bathMat: number;
  slipper: number;
}

export interface Room {
  id: string;
  number: string;
  floor: number;
  type: RoomCategory;
  status: RoomStatus;
  guestName?: string;
  notes?: string;
  lastCleaned?: string;
  facilities: Facilities;
}

export interface Statistics {
  totalRooms: number;
  occupiedRooms: number;
  roomStatusCount: Record<RoomStatus, number>;
}
