# TutorHub

A campus peer tutoring app where students find, book and check in to tutoring sessions.

## Screenshots
![Login](screenshots/login.jpg)
![Sessions](screenshots/sessions.jpg)
![Session details](screenshots/details.jpg)
![My Bookings](screenshots/bookings.jpg)

## Features
- Register, log in and log out
- Search by subject or tutor, and filter by category
- Book or cancel a session, with a schedule conflict warning
- Check in within 200 meters of the room
- Session reminder and profile photo

## Tools
- Expo with TypeScript: the app framework
- React Navigation (not Expo Router): stack and tabs
- Zustand: filter and profile photo
- TanStack Query: sessions and bookings
- Supabase: database, login and Row Level Security
- AsyncStorage: keeps data after restart
- expo-image-picker, expo-location, expo-notifications: phone features
- Jest and Testing Library: tests
- EAS Build: Android APK

## Navigation
Splash, then the Auth stack (Login, Register) or the App stack:
tabs (Sessions, My Bookings, Profile), SessionDetails { sessionId }, BookSession { sessionId }.

## Where state lives
- Filter and photo: Zustand, because they are settings on the device
- Sessions and bookings: TanStack Query, because they come from the server
- Login: AuthContext, because the whole app needs it

## Conflict rule
Two sessions conflict when they are on the same day and each starts before the other ends.
Sessions that only touch do not conflict.

## My enhancement
My Bookings is grouped by day, in weekday order.

## How to run
1. npm install
2. Copy .env.example to .env and fill it in
3. npx expo start

Demo account: demo@uayan.com / uayan12345

## Tests
npm test

## Debugging story
- Reproduce: the app showed "Could not load sessions" and Retry did not help.
- Locate: calling the Supabase REST address from PowerShell returned 404, although the tables existed.
- Explain: the Supabase API had most likely not reloaded its list of tables.
- Fix: I ran "notify pgrst, 'reload schema';" and the request returned 200 with 8 sessions.

## Preview build
https://expo.dev/accounts/uayan/projects/tutorhub/builds/a2f1369c-99ca-4743-8949-935e90a64d6c