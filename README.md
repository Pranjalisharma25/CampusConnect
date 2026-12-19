
# CampusConnect – College Event & Student Activity Manager

## Project Overview

CampusConnect is a mobile application developed using React Native and Expo to simplify access to college events, student activities and important campus announcements.

The application provides a centralized platform where students can explore upcoming events, filter activities according to their interests and bookmark events for future reference.

## Problem Statement

Students often miss important college events and announcements because information is distributed across multiple communication channels. CampusConnect aims to address this problem by providing an organized and accessible mobile application.

## Project Objectives

- Provide centralized access to college events.
- Improve awareness of campus activities.
- Simplify event discovery through search and filtering.
- Allow students to save events of interest.
- Provide an intuitive and user-friendly interface.

## Key Features

| Feature | Description |
|---|---|
| Home Dashboard | Displays featured and upcoming events. |
| Event Listing | Displays available college activities. |
| Search | Allows students to search events by title. |
| Category Filtering | Filters events according to category. |
| Event Details | Displays date, time, venue and organizer information. |
| Saved Events | Allows users to bookmark and remove events. |
| Persistent Storage | Retains bookmarked events after restarting the application. |
| Campus Notices | Displays important college announcements. |
| Navigation | Provides smooth navigation between application screens. |

## Technology Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and testing environment |
| JavaScript | Application logic |
| React Navigation | Screen and tab navigation |
| AsyncStorage | Persistent local data storage |
| Expo Vector Icons | User interface icons |
| VS Code | Source code development |
| Git and GitHub | Version control and source code management |

## Application Screenshots

### Home Dashboard and Events

<p align="center">
  <img src="screenshots/home.jpeg" width="260" />
  <img src="screenshots/events.jpeg" width="260" />
</p>

### Category Filtering and Event Details

<p align="center">
  <img src="screenshots/filter.jpeg" width="260" />
  <img src="screenshots/details.jpeg" width="260" />
</p>

### Saved Events and Campus Notices

<p align="center">
  <img src="screenshots/saved.jpeg" width="260" />
  <img src="screenshots/notices.jpeg" width="260" />
</p>

## Application Architecture

```mermaid
flowchart TD
    A[CampusConnect App] --> B[Navigation System]
    B --> C[Home Screen]
    B --> D[Events Screen]
    B --> E[Saved Events Screen]
    B --> F[Notices Screen]
    C --> G[Event Details Screen]
    D --> G
    E --> G
    C --> H[Local Event Data]
    D --> H
    G --> I[Bookmark State]
    E --> I
    I <--> J[AsyncStorage]
```

## Project Directory Structure

```text
CampusConnect/
├── assets/
├── screenshots/
│   ├── home.jpeg
│   ├── events.jpeg
│   ├── filter.jpeg
│   ├── details.jpeg
│   ├── saved.jpeg
│   └── notices.jpeg
├── src/
│   ├── data/
│   │   └── events.js
│   └── screens/
│       ├── HomeScreen.js
│       ├── EventsScreen.js
│       ├── EventDetailsScreen.js
│       ├── BookmarksScreen.js
│       └── AnnouncementsScreen.js
├── App.js
├── app.json
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Visual Studio Code
- Expo Go mobile application
- Git

### Clone the Repository

```bash
git clone https://github.com/Pranjalisharma25/CampusConnect.git
cd CampusConnect
```

### Install Dependencies

```bash
npm install
```

### Run the Application

```bash
npx expo start
```

Scan the generated QR code using Expo Go or a supported device camera. Ensure that the mobile device and computer are connected to the same network when using LAN mode.

## Development Methodology

The application was developed through the following stages:

1. Requirement analysis and problem identification.
2. Application planning and interface design.
3. Development of individual application screens.
4. Implementation of navigation and event management.
5. Integration of persistent local storage.
6. Functional testing and interface refinement.
7. Documentation and GitHub deployment of source code.

## Application Testing

| Test Case | Status |
|---|---|
| Home screen rendering | Passed |
| Event listing | Passed |
| Event details navigation | Passed |
| Event search | Passed |
| Category filtering | Passed |
| Bookmark functionality | Passed |
| Saved events display | Passed |
| Bookmark removal | Passed |
| Campus notices display | Passed |
| Local storage persistence | Passed |

The application was tested on a physical iOS device using Expo Go.

## Current Limitations

- Event information and announcements are stored locally.
- The application does not include user authentication.
- Online event registration is not currently supported.
- A backend server and cloud database are not integrated.

## Future Scope

- Student authentication and personalized profiles.
- Online event registration.
- Push notifications and event reminders.
- Cloud database integration.
- Administrator dashboard for managing campus activities.
- Real-time campus announcements.

## Documentation and Resources

- [React Native](https://reactnative.dev/)
- [Expo](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)

## Developer Information

**Name:** Pranjali Sharma  
**Course:** Bachelor of Computer Applications (BCA)  
**Semester:** V  
**University:** ITM University, Raipur  
**Subject:** React Native Mobile Application Development  

## Conclusion

CampusConnect demonstrates the practical implementation of mobile application development using React Native. The project incorporates component-based development, screen navigation, state management, search, filtering and persistent local storage to provide a functional campus activity management application.

## License

This project is available under the MIT License.
