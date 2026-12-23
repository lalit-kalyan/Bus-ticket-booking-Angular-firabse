# Bus Ticket Booking

An Angular web application for searching bus trips and managing bookings. Travelers can browse buses, select seats, and view their bookings; corporators can manage bus listings.

## Features

- Search bus listings by route and travel date
- Register and sign in with Firebase Authentication
- Select seats, enter passenger details, and create bookings
- View a traveler's bookings
- Add, update, and remove bus listings
- Upload bus images to Firebase Storage
- Role-aware routes for traveler and corporator flows
- Profile, help, and admin pages

## Tech Stack

- Angular 18 and TypeScript
- AngularFire and Firebase
- Cloud Firestore for bus and booking data
- Firebase Authentication for user sign-in
- Firebase Storage for bus images
- RxJS, SCSS, and Tailwind CSS

## Requirements

- Node.js 18.19.1+, 20.11.1+, or 22.x
- npm
- A Firebase project with the services used by the app enabled

## Getting Started

1. Install the project dependencies:

   ```bash
   npm install
   ```

2. Configure the Firebase web app settings in `src/environments/environment.ts`. In the Firebase console, enable the Authentication providers used by the app, create a Cloud Firestore database, and set up Cloud Storage if image uploads are needed.

3. Start the development server:

   ```bash
   npm start
   ```

   Open `http://localhost:4200/` in your browser.

## Available Commands

| Command | Description |
| --- | --- |
| `npm start` | Start the Angular development server |
| `npm run build` | Create a production build |
| `npm run watch` | Build in development mode and rebuild on changes |
| `npm test` | Run unit tests with Karma |

## Firebase Data

The application stores data in these Firestore collections:

- `buses` — bus routes, schedules, fares, seat availability, and bus details
- `bookings` — booking records, including passenger and seat information

Firebase Authentication handles sign-in. Firebase Storage is used for uploaded bus images.

## Project Structure

```text
src/
├── app/
│   ├── components/   # Shared UI components
│   ├── guards/       # Authentication and role-based route guards
│   ├── pages/        # Home, traveler, corporator, admin, and support pages
│   ├── services/     # Firebase and application services
│   ├── app.routes.ts # Application routes
│   └── app.config.ts # Angular and Firebase providers
├── environments/     # Firebase environment configuration
└── styles.scss       # Global styles
public/               # Static assets
```

## Production Build and Hosting

Build the application with:

```bash
npm run build
```

The Angular application builder writes browser assets under `dist/bus-ticket-booking/browser`. This folder can be deployed to Firebase Hosting or another static web host. Configure the host to serve `index.html` for application routes so Angular's client-side routing works after refresh.

**Production configuration note:** `angular.json` is configured to replace `src/environments/environment.ts` with `src/environments/environment.prod.ts` for production builds. Create and configure that production environment file before running a production build; it is not currently present in this repository.

## Security Notes

- Firebase web app configuration is included in the client bundle and should not be treated as a secret.
- Protect Firestore and Storage data with Firebase Security Rules. Enforce authentication, ownership, and role permissions in the rules rather than relying only on client-side route guards.
- Never add Firebase service-account credentials or other server-side private keys to this frontend project.
