
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Room, RoomStatus, Statistics } from './types';
import { INITIAL_ROOMS } from './constants';
import PublicView from './components/PublicView';
import AdminDashboard from './components/AdminDashboard';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>(() => {
    const saved = localStorage.getItem('hms_rooms_v2');
    return saved ? JSON.parse(saved) : INITIAL_ROOMS;
  });
  const [currentView, setCurrentView] = useState<'public' | 'admin' | 'stats'>('admin');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Synchronize data between tabs automatically
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'hms_rooms_v2' && e.newValue) {
        setRooms(JSON.parse(e.newValue));
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  useEffect(() => {
    localStorage.setItem('hms_rooms_v2', JSON.stringify(rooms));
  }, [rooms]);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    // Simulate network delay
    setTimeout(() => {
      const saved = localStorage.getItem('hms_rooms_v2');
      if (saved) {
        setRooms(JSON.parse(saved));
      }
      setIsRefreshing(false);
    }, 800);
  }, []);

  const stats: Statistics = useMemo(() => {
    const total = rooms.length;
    const occupiedCount = rooms.filter(r => 
      [RoomStatus.O, RoomStatus.OC, RoomStatus.OD, RoomStatus.SU].includes(r.status)
    ).length;
    
    const statusCount = Object.values(RoomStatus).reduce((acc, status) => {
      acc[status] = rooms.filter(r => r.status === status).length;
      return acc;
    }, {} as Record<RoomStatus, number>);

    return {
      totalRooms: total,
      occupiedRooms: occupiedCount,
      roomStatusCount: statusCount
    };
  }, [rooms]);

  const handleUpdateRoom = (updatedRoom: Room) => {
    setRooms(prev => prev.map(r => r.id === updatedRoom.id ? updatedRoom : r));
  };

  const handleDeleteRoom = (id: string) => {
    if (confirm('Are you sure you want to delete this room?')) {
      setRooms(prev => prev.filter(r => r.id !== id));
    }
  };

  const handleAddRoom = (newRoom: Room) => {
    setRooms(prev => [...prev, newRoom]);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      <main className="flex-1 overflow-y-auto h-screen custom-scrollbar relative">
        {currentView === 'public' && (
          <PublicView 
            rooms={rooms} 
            onUpdateRoom={handleUpdateRoom} 
            onRefresh={handleRefresh}
            isRefreshing={isRefreshing}
          />
        )}
        {currentView === 'admin' && (
          <AdminDashboard 
            rooms={rooms} 
            stats={stats} 
            onUpdateRoom={handleUpdateRoom}
            onAddRoom={handleAddRoom}
            onDeleteRoom={handleDeleteRoom}
            onRefresh={handleRefresh}
            isRefreshing={isRefreshing}
          />
        )}
        {currentView === 'stats' && (
          <div className="p-8">
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl font-bold text-teal-800 text-center lg:text-left">Detailed Room Statistics</h1>
              <button 
                onClick={handleRefresh}
                className={`p-2 rounded-full hover:bg-slate-200 transition-all ${isRefreshing ? 'animate-spin' : ''}`}
              >
                <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(stats.roomStatusCount).map(([status, count]) => (
                <div key={status} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center transition-transform hover:scale-105">
                  <span className="font-bold text-slate-600">{status}</span>
                  <span className="text-2xl font-black text-teal-600">{count}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
