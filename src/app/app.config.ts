import {  provideZoneChangeDetection } from '@angular/core';
import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { getFunctions, provideFunctions } from '@angular/fire/functions';
import { getStorage, provideStorage } from '@angular/fire/storage';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { provideAnimations } from '@angular/platform-browser/animations';

import { routes } from './app.routes';
import { environment } from '../environments/environment';
import { provideToastr } from 'ngx-toastr';
import { 
  LucideAngularModule, 
  Headphones, 
  User, 
  ChevronDown, 
  LogOut, 
  Building, 
  BusFront, 
  Plus, 
  Ticket,
  Phone,
  Mail,
  Search,
  ArrowRight,
  UserCircle,
  Calendar
} from 'lucide-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimations(),
    provideToastr({
      timeOut: 4000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
      closeButton: true,
    }),
    provideZoneChangeDetection({ eventCoalescing: true }),
    
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideFunctions(() => getFunctions()),
    provideStorage(() => getStorage()),
    importProvidersFrom(
      LucideAngularModule.pick({
        Headphones,
        User,
        ChevronDown,
        LogOut,
        Building,
        BusFront,
        Plus,
        Ticket,
        Phone,
        Mail,
        Search,
        ArrowRight,
        UserCircle,
        Calendar,
        // Jo aur icons use kar rahe ho unko yahan add karte raho
      })
    ),
    
  ]
};
