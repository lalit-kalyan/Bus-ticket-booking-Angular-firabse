import { inject, Injectable } from '@angular/core';
import {
  Firestore,
  collection,
  collectionData,
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
} from '@angular/fire/firestore';
import {
  Storage,
  ref,
  uploadBytes,
  getDownloadURL,
} from '@angular/fire/storage';
import { getDocs, limit } from 'firebase/firestore';
import { Observable } from 'rxjs';

export interface City {
  code: string; // Database mein save hoga (HYD, BLR, etc.)
  name: string; // User ko dikhayega (Hyderabad, Bangalore)
}

export interface Bus {
  id?: string;
  name: string;
  from: string;
  to: string;
  departureTime: string;
  arrivalTime: string;
  price: number;
  seatsAvailable: number;
  date: string;
  type: 'AC' | 'Non-AC' | 'Sleeper' | 'Semi-Sleeper' | 'Luxury';
}

@Injectable({
  providedIn: 'root',
})
export class FirebaseService {
  private firestore = inject(Firestore);
  private storage = inject(Storage);

  private busesCollection = collection(this.firestore, 'buses');
  constructor() { }

  async addBus(bus: Omit<Bus, 'id'>): Promise<String> {
    const docRef = await addDoc(this.busesCollection, bus);
    return docRef.id;
  }

  // Get All Buses
  getBuses(): Observable<Bus[]> {
    return collectionData(this.busesCollection, {
      idField: 'id',
    }) as Observable<Bus[]>;
  }

  searchBuses(from: string, to: string, date: string): Observable<Bus[]> {
    console.log('inside firebase service');
    console.log(from, to, date);
    const q = query(
      this.busesCollection,
      where('from', '==', from),
      where('to', '==', to),
      where('date', '==', date),
    );
    return collectionData(q, { idField: 'id' }) as Observable<Bus[]>;
  }


  // ==================== STORAGE (Images) ====================
  async uploadBusImage(file: File): Promise<string> {
    const filePath = `bus-images/${Date.now()}_${file.name}`;
    const storageRef = ref(this.storage, filePath);

    await uploadBytes(storageRef, file);
    return getDownloadURL(storageRef);
  }

  async createBooking(bookingData: any) {
    const bookingsCollection = collection(this.firestore, 'bookings');
    return addDoc(bookingsCollection, {
      ...bookingData,
      createdAt: new Date(),
    });
  }

  async getBookedSeats(busId: string, date: string): Promise<number[]> {
    const bookingsCollection = collection(this.firestore, 'bookings');

    const q = query(
      bookingsCollection,
      where('busId', '==', busId),
      where('date', '==', date),
    );

    const snapshot = await getDocs(q);
    console.log('IN THE SERVICE ');

    let bookedSeats: number[] = [];

    snapshot.forEach((doc) => {
      const data = doc.data();
      if (data['passengers']) {
        const seats = data['passengers'].map((p: any) => p.seatNumber);
        bookedSeats = [...bookedSeats, ...seats];
      }
    });
    console.log(bookedSeats);
    return bookedSeats;
  }

  // Get all bookings of current user
  getUserBookings(userId: string) {
    const bookingsCollection = collection(this.firestore, 'bookings');
    const q = query(bookingsCollection, where('userId', '==', userId));
    return collectionData(q, { idField: 'id' });
  }


  // 1. Get all buses added by a specific user
  getBusesByUser(userId: string) {
    console.log(userId)
    const busesCollection = collection(this.firestore, 'buses');
    const q = query(busesCollection, where('userId', '==', userId));
    return collectionData(q, { idField: 'id' });
  }

  // 2. Delete a bus
  async deleteBus(busId: string) {
    const busDoc = doc(this.firestore, `buses/${busId}`);
    return deleteDoc(busDoc);
  }

  // 3. Update a bus
  async updateBus(busId: string, data: Partial<Bus>) {
    const busDoc = doc(this.firestore, `buses/${busId}`);
    return updateDoc(busDoc, data);
  }

  // Get buses starting from a specific city (max 10 by default)
  getBusesByFromCity(cityCode: string, limitCount: number = 10) {
    const busesCollection = collection(this.firestore, 'buses');

    const q = query(
      busesCollection,
      where('from', '==', cityCode),
      limit(limitCount)
    );

    return collectionData(q, { idField: 'id' });
  }

  async addSampleBuses() {
  const sampleBuses = [
    { name: 'RedBus Express', from: 'DEL', to: 'MUM', departureTime: '21:30', arrivalTime: '11:00', price: 1299, seatsAvailable: 38, date: '2026-10-25', type: 'AC' as const, addedBy: null },
    { name: 'VRL Travels', from: 'DEL', to: 'BLR', departureTime: '22:00', arrivalTime: '12:30', price: 1499, seatsAvailable: 40, date: '2026-10-25', type: 'AC' as const, addedBy: null },
    { name: 'Orange Travels', from: 'MUM', to: 'PUN', departureTime: '23:15', arrivalTime: '04:30', price: 699, seatsAvailable: 42, date: '2026-10-26', type: 'Non-AC' as const, addedBy: null },
    { name: 'KSRTC Airavat', from: 'BLR', to: 'HYD', departureTime: '22:45', arrivalTime: '07:15', price: 899, seatsAvailable: 36, date: '2026-10-25', type: 'AC' as const, addedBy: null },
    { name: 'SRS Travels', from: 'HYD', to: 'BLR', departureTime: '21:00', arrivalTime: '05:45', price: 849, seatsAvailable: 40, date: '2026-10-26', type: 'AC' as const, addedBy: null },
    { name: 'Parveen Travels', from: 'CHN', to: 'BLR', departureTime: '22:30', arrivalTime: '06:00', price: 799, seatsAvailable: 38, date: '2026-10-25', type: 'AC' as const, addedBy: null },
    { name: 'Royal Travels', from: 'DEL', to: 'JAIP', departureTime: '20:30', arrivalTime: '01:45', price: 599, seatsAvailable: 44, date: '2026-10-26', type: 'Non-AC' as const, addedBy: null },
    { name: 'Sharma Travels', from: 'MUM', to: 'AHM', departureTime: '23:00', arrivalTime: '06:30', price: 749, seatsAvailable: 40, date: '2026-10-25', type: 'AC' as const, addedBy: null },

    { name: 'Green Line', from: 'KOL', to: 'DEL', departureTime: '19:45', arrivalTime: '14:00', price: 1699, seatsAvailable: 36, date: '2026-10-27', type: 'Sleeper' as const, addedBy: null },
    { name: 'Rajdhani Travels', from: 'LKO', to: 'DEL', departureTime: '21:15', arrivalTime: '04:30', price: 649, seatsAvailable: 42, date: '2026-10-25', type: 'AC' as const, addedBy: null },
    { name: 'Patel Tours', from: 'AHM', to: 'MUM', departureTime: '22:00', arrivalTime: '05:45', price: 699, seatsAvailable: 40, date: '2026-10-26', type: 'Non-AC' as const, addedBy: null },
    { name: 'Neeta Travels', from: 'PUN', to: 'MUM', departureTime: '23:30', arrivalTime: '04:00', price: 549, seatsAvailable: 44, date: '2026-10-25', type: 'Non-AC' as const, addedBy: null },
    { name: 'IntrCity SmartBus', from: 'BLR', to: 'CHN', departureTime: '22:15', arrivalTime: '05:30', price: 799, seatsAvailable: 38, date: '2026-10-26', type: 'AC' as const, addedBy: null },
    { name: 'Kallada Travels', from: 'HYD', to: 'CHN', departureTime: '21:45', arrivalTime: '10:30', price: 1199, seatsAvailable: 36, date: '2026-10-27', type: 'Sleeper' as const, addedBy: null },
    { name: 'Raj Express', from: 'DEL', to: 'LKO', departureTime: '22:30', arrivalTime: '05:15', price: 599, seatsAvailable: 40, date: '2026-10-25', type: 'AC' as const, addedBy: null },
    { name: 'Hans Travels', from: 'JAIP', to: 'DEL', departureTime: '23:00', arrivalTime: '04:45', price: 549, seatsAvailable: 42, date: '2026-10-26', type: 'Non-AC' as const, addedBy: null },
    { name: 'Mahendra Travels', from: 'NAG', to: 'MUM', departureTime: '20:30', arrivalTime: '08:00', price: 899, seatsAvailable: 38, date: '2026-10-25', type: 'AC' as const, addedBy: null },
    { name: 'Shrinath Travels', from: 'IND', to: 'AHM', departureTime: '21:00', arrivalTime: '06:30', price: 749, seatsAvailable: 40, date: '2026-10-26', type: 'AC' as const, addedBy: null },
    { name: 'Prasanna Travels', from: 'CHN', to: 'HYD', departureTime: '22:00', arrivalTime: '10:45', price: 1099, seatsAvailable: 36, date: '2026-10-27', type: 'Sleeper' as const, addedBy: null },
    { name: 'National Travels', from: 'BPL', to: 'DEL', departureTime: '19:30', arrivalTime: '08:00', price: 999, seatsAvailable: 40, date: '2026-10-25', type: 'AC' as const, addedBy: null },
  ];

  let successCount = 0;

  for (const bus of sampleBuses) {
    try {
      await this.addBus(bus);
      successCount++;
      console.log(`Added: ${bus.name}`);
    } catch (error) {
      console.error(`Failed to add ${bus.name}:`, error);
    }
  }

  console.log(`✅ Successfully added ${successCount} buses`);
  return successCount;
}

}


