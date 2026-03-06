# io-smart-web

A smart home control panel web app built with React Native (Expo Web). It communicates with a backend service (`io-engine`) to control and monitor home automation devices across multiple zones.

## Features

- **Zones** — tab-based navigation between rooms/areas
- **Lights** — brightness, color, and scene-based light control
- **Blinds** — open/close control for window blinds
- **Temperature** — thermostat control with scene support
- **Sensors** — sensor state display with lock toggle
- **Scenes** — activate/reset predefined lighting and device scenes
- **Sound** — sound preset and definition management
- **Event Logs** — activity log viewer with charts (Recharts)

## Tech Stack

- React Native + Expo (web target)
- Redux Toolkit for state management
- MUI (Material UI) for UI components
- styled-components for styling
- React Navigation (tab + stack)
- Recharts for event log graphs

## Backend

Expects a running `io-engine` REST API at `/io-engine` on the same host. API base URL is resolved dynamically from `window.location`.

## Getting Started

```bash
npm install
npm run web
```

Requires Node < 17 and npm < 8.2.
