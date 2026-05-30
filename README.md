# CINEMAX Movie App

![React Native](https://img.shields.io/badge/React%20Native-0.81.5-61dafb?style=flat-square)
![Expo](https://img.shields.io/badge/Expo-54-000020?style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?style=flat-square)
![Status](https://img.shields.io/badge/Status-Final%20Project-12cdd9?style=flat-square)

CINEMAX is a React Native movie application built for the **React Native Final Project** in class **PT SD 16 SAT**. The app supports account authentication, email verification, movie browsing, movie search, movie details, watch list storage, and profile management.

## Project Info

| Item | Detail |
| --- | --- |
| Project | CINEMAX Movie App |
| Subject | React Native Final Project |
| Class | PT SD 16 SAT |
| Framework | React Native with Expo |
| Language | TypeScript |
| Submission Folder | `PT-SD-16-SAT-CINEMAX-ReactNative-FinalProject-YeunVicheka-EngreaksmeyKimreach-MeimeiSiv-HeangLyly` |

## Team Members

| No. | Name |
| --- | --- |
| 1 | Yeun Vicheka |
| 2 | Engreaksmey Kimreach |
| 3 | Meimei Siv |
| 4 | Heang Lyly |

## Features

**Authentication**

- Register with first name, last name, email, and password
- Login and logout
- Email verification code
- Forgot password and reset password
- Change password

**Movies**

- Browse now playing, upcoming, top rated, and popular movies
- Search movies by title
- View movie details, overview, reviews, and cast
- Load posters and backdrop images from TMDB

**Profile and Storage**

- View and edit profile information
- Save profile cache with AsyncStorage
- Save movies to a local watch list
- Remove saved movies and clear watch list cache
- Use default profile avatar

## Tech Stack

| Area | Technology |
| --- | --- |
| App Framework | React Native, Expo |
| Language | TypeScript |
| Navigation | React Navigation |
| Local Storage | AsyncStorage |
| Icons | Expo Vector Icons |
| Movie Data | TMDB API |
| Authentication | Teacher Laravel Authentication API |

## APIs

Authentication API:

```text
https://laravel-auth-api-opal.vercel.app/api/
```

Used for:

- Register
- Login
- Logout
- Email verification
- Forgot password
- Reset password
- Profile
- Edit profile
- Change password

Movie data is loaded from TMDB. The TMDB token and image URLs are configured in:

```text
src/constants/ApiConfig.ts
```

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

| File | Purpose |
| --- | --- |
| `App.tsx` | App entry and navigation setup |
| `src/navigation/RootStack.tsx` | All app routes |
| `src/network/services/AuthService.ts` | Authentication API requests |
| `src/network/services/MovieService.ts` | TMDB movie API requests |
| `src/network/services/TokenService.ts` | Token storage |
| `src/network/services/WatchListService.ts` | Local watch list storage |
| `src/constants/ApiConfig.ts` | TMDB API configuration |

## How To Run

Clone the repository:

```powershell
git clone https://github.com/Vicihka/PT-SD-16-SAT-CINEMAX-ReactNative-FinalProject-YeunVicheka-EngreaksmeyKimreach-MeimeiSiv-HeangLyly.git
```

Open the project folder:

```powershell
cd "PT-SD-16-SAT-CINEMAX-ReactNative-FinalProject-YeunVicheka-EngreaksmeyKimreach-MeimeiSiv-HeangLyly"
```

Install dependencies:

```powershell
npm install
```

Start the app:

```powershell
npx expo start
```

Run on web:

```powershell
npx expo start --web
```

## Project Notes

- This project does not include its own backend. It uses the provided teacher authentication API.
- Movie information is loaded from TMDB.
- Watch list data is saved locally with AsyncStorage because no watch list API was provided.
- Profile photo upload is not included because the teacher API does not provide reliable photo storage or a stable returned image URL during phone testing.

## License

This project is submitted for school final project evaluation.
