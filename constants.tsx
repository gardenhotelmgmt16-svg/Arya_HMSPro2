
import { RoomStatus, Room, Facilities } from './types';

export const STATUS_METADATA: Record<RoomStatus, { label: string, color: string, bg: string, border: string }> = {
  [RoomStatus.EA]: { label: 'Empty / Available', color: 'text-white', bg: 'bg-green-900', border: 'border-green-950' }, // Dark Green
  [RoomStatus.VR]: { label: 'Vacant Ready', color: 'text-white', bg: 'bg-yellow-600', border: 'border-yellow-700' }, // Dark Yellow
  [RoomStatus.VD]: { label: 'Vacant Dirty', color: 'text-white', bg: 'bg-orange-500', border: 'border-orange-600' }, // Orange
  [RoomStatus.VC]: { label: 'Vacant Clean', color: 'text-white', bg: 'bg-blue-600', border: 'border-blue-700' }, // Blue
  [RoomStatus.OOO]: { label: 'Out of Order', color: 'text-white', bg: 'bg-red-700', border: 'border-red-800' }, // Red
  [RoomStatus.OD]: { label: 'Occupied Dirty', color: 'text-white', bg: 'bg-pink-500', border: 'border-pink-600' }, // Pink
  [RoomStatus.OC]: { label: 'Occupied Clean', color: 'text-white', bg: 'bg-teal-500', border: 'border-teal-600' }, 
  [RoomStatus.O]: { label: 'Occupied', color: 'text-white', bg: 'bg-teal-700', border: 'border-teal-800' },
  [RoomStatus.SU]: { label: 'Self Use / Stayover', color: 'text-white', bg: 'bg-[#5D4037]', border: 'border-[#3E2723]' }, // Brown (Coklat)
  [RoomStatus.VD_EA]: { label: 'VD / EA', color: 'text-white', bg: 'bg-orange-700', border: 'border-orange-800' },
};

const defaultFacilities: Facilities = {
  sheet: 2,
  duvet: 1,
  pillowCase: 2,
  towel: 2,
  bathMat: 1,
  slipper: 2
};

const generateRooms = () => {
  const rooms: Room[] = [];
  
  // Floor 1: 101 - 121
  for (let i = 101; i <= 121; i++) {
    rooms.push({
      id: `r-${i}`,
      number: `${i}`,
      floor: 1,
      type: i > 115 ? 'Deluxe' : 'Standard',
      status: RoomStatus.VR,
      facilities: { ...defaultFacilities }
    });
  }

  // Floor 2: 201 - 220
  for (let i = 201; i <= 220; i++) {
    rooms.push({
      id: `r-${i}`,
      number: `${i}`,
      floor: 2,
      type: i > 215 ? 'Suite' : 'Deluxe',
      status: RoomStatus.VR,
      facilities: { ...defaultFacilities }
    });
  }

  // Floor 3: 301 - 321
  for (let i = 301; i <= 321; i++) {
    rooms.push({
      id: `r-${i}`,
      number: `${i}`,
      floor: 3,
      type: i > 315 ? 'Penthouse' : 'Suite',
      status: RoomStatus.VR,
      facilities: { ...defaultFacilities }
    });
  }

  return rooms;
};

export const INITIAL_ROOMS: Room[] = generateRooms();
