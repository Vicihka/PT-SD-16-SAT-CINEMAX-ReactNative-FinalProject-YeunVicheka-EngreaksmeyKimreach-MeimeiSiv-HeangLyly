# CINEMAX Movie App

React Native final project for class **PT SD 16 SAT**.

CINEMAX is a mobile movie application built with Expo, React Native, and TypeScript. The app allows users to register, log in, verify their account, browse movies, search movies, view movie details, save movies to a watch list, and manage their profile.

## Project Information

- Project name: CINEMAX Movie App
- Submission folder: PT-SD-16-SAT-CINEMAX-ReactNative-FinalProject-YeunVicheka-EngreaksmeyKimreach-MeimeiSiv-HeangLyly
- Subject: React Native Final Project
- Class: PT SD 16 SAT
- Framework: React Native with Expo
- Language: TypeScript

## Team Members

- Yeun Vicheka
- Engreaksmey Kimreach
- Meimei Siv
- Heang Lyly

## Main Features

- Register new account
- Login and logout
- Email verification code
- Forgot password and reset password
- View and edit profile information
- Change password
- Browse now playing, upcoming, top rated, and popular movies
- Search movies by title
- View movie detail, overview, reviews, and cast
- Save movies to a local watch list
- Clear saved watch list cache
- Profile page with default avatar and settings

## Technologies Used

- React Native
- Expo
- TypeScript
- React Navigation
- AsyncStorage
- TMDB API
- Teacher Laravel authentication API

## APIs Used

Authentication API:

```text
https://laravel-auth-api-opal.vercel.app/api/
```

This API is used for register, login, logout, email verification, forgot password, profile, edit profile, and change password.

TMDB API is used for movie data:

- Now playing movies
- Upcoming movies
- Popular movies
- Top rated movies
- Movie search
- Movie detail
- Movie cast
- Poster and backdrop images

TMDB configuration is stored in:

```text
src/constants/ApiConfig.ts
```

## Profile Photo Note

Profile photo upload is not included in this project. The profile screens use a default avatar because the teacher API does not provide reliable photo storage or a stable returned image URL during phone testing.

## Project Structure

```text
src
├── components
├── constants
├── navigation
├── network
│   ├── models
│   └── services
├── screens
│   ├── auth
│   ├── home
│   ├── profile
│   ├── search
│   └── watchlist
└── utils
```

## Important Files

```text
App.tsx
src/navigation/RootStack.tsx
src/network/services/AuthService.ts
src/network/services/MovieService.ts
src/network/services/TokenService.ts
src/network/services/WatchListService.ts
```

## How To Run

Open PowerShell in the project folder:

```powershell
cd "D:\Term3 IT STEP\REACT NATIVE\PT-SD-16-SAT-CINEMAX-ReactNative-FinalProject-YeunVicheka-EngreaksmeyKimreach-MeimeiSiv-HeangLyly"
npm install
npx expo start
```

For web testing:

```powershell
npx expo start --web
```
