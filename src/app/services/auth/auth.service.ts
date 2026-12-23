import { inject, Injectable } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, User } from '@angular/fire/auth';
import { Firestore, doc, setDoc, getDoc } from '@angular/fire/firestore';
import { Observable, from, map } from 'rxjs';
import { ToastrService } from 'ngx-toastr';

export interface UserData {
  uid: string;
  name: string;
  email: string;
  mobile: string;
  userType: 'traveler' | 'corporator';
  createdAt?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private auth = inject(Auth);
  private firestore = inject(Firestore);
  private toastr = inject(ToastrService);

  constructor() { }


  // ==================== REGISTER ====================
  async register(name: string, email: string, mobile: string, password: string, userType: 'traveler' | 'corporator'): Promise<User> {
    try {
      // Create user in Firebase Authentication
      const userCredential = await createUserWithEmailAndPassword(this.auth, email, password);
      const user = userCredential.user;

      // Save additional user data in Firestore
      await setDoc(doc(this.firestore, 'users', user.uid), {
        uid: user.uid,
        name,
        email,
        mobile,
        userType,
        createdAt: new Date()
      });

      
      return user;

    } catch (error: any) {
      this.toastr.error(error.message || 'Registration failed', 'Error');
      throw error;
    }
  }


  // ==================== LOGIN ====================
  async login(email: string, password: string): Promise<User> {
    try {
      const userCredential = await signInWithEmailAndPassword(this.auth, email, password);
      
      return userCredential.user;
    } catch (error: any) {
      this.toastr.error('Invalid email or password', 'Login Failed');
      throw error;
    }
  }

  // ==================== LOGOUT ====================
  async logout(): Promise<void> {
    try {
      await signOut(this.auth);
      this.toastr.info('Logged out successfully', 'Goodbye');
    } catch (error) {
      this.toastr.error('Logout failed', 'Error');
      throw error;
    }

  }

  // ==================== GET CURRENT USER DATA ====================
// Improved version
async getCurrentUserData(): Promise<UserData | null> {
  return new Promise((resolve) => {
    // Wait for auth state
    this.auth.onAuthStateChanged(async (user) => {
      if (!user) {
        resolve(null);
        return;
      }

      try {
        const userDoc = await getDoc(doc(this.firestore, 'users', user.uid));
        if (userDoc.exists()) {
          resolve(userDoc.data() as UserData);
        } else {
          resolve(null);
        }
      } catch (error) {
        console.error(error);
        resolve(null);
      }
    });
  });
}

  // Observable for auth state
  get authState() {
    return new Observable<User | null>(subscriber => {
      this.auth.onAuthStateChanged(subscriber);
    });
  }

}
