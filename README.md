# IoT DEVICES MONITOR

_~ A web application for real-time tracking, management, and monitoring of IoT hardware devices._

## Tech Stack
- **Framework:** Next.js 16 (App Router), React 19
- **Language:** TypeScript
- **Database:** MySQL (mysql2)
- **Tooling:** Biome (Linter/Formatter)

![Img1](./_demo/img1.png)
![Img1](./_demo/img2.png)
![Img1](./_demo/img3.png)


**Video preview:** [DEMO VIDEO](./_demo/vid.mp4)

## Key Features
- **Real-Time Monitoring:** Tracks device online/offline status using a custom server-side heartbeat mechanism.
- **Activity Tracking:** Logs connection sessions, including start/end times, duration, and source IPs.
- **Location Management:** Assigns devices to specific rooms and tracks movement/replacement history.
- **Event Logging:** Centralized log for system events (Info, Warning, Critical) with sorting and filtering.
- **Auto-Refreshing UI:** Dashboard and event tables poll for updates every second.
- **Admin Controls:** Manage rooms, rename devices, and clear historical logs.

## Specifics
- **Background Heartbeat Monitor:** A server-side interval (`src/lib/heartbeat-monitor.ts`) automatically marks devices as offline and closes activity sessions if no heartbeat is received within a configured timeframe.
- **Relational Data:** Uses `MySQL` to maintain strict relationships between `Devices`, `Rooms`, `Activities`, and `Events`.
- **Lightweight Navigation:** Uses React Context (PageProvider) for fast, client-side page switching without full Next.js routing overhead.