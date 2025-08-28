# G.E.A.R.T. MVP Implementation Plan (Story Points)

Use context7 MCP protocol whenever you need to read documentation.

## 1. Project Setup
- Initialize Next.js project
- Set up TypeScript
- Install and configure ESLint, Prettier
- Add Google Maps API keys to environment variables
- Set up basic folder structure for app, components, utils

## 2. Live Map: Godzilla's "Tour of Destruction"
### 2.1. Map Integration
- Add Google Maps to main screen
- Style map with dark "disaster" theme
- Center map on Japan by default

### 2.2. Godzilla Marker
- Create custom Godzilla icon
- Add static Godzilla marker to map
- Animate Godzilla marker (walking in place)
- Add tap event to play roar sound

### 2.3. Path of Destruction
- Store Godzilla's movement history (mock data)
- Draw polyline for destruction path
- Update polyline as Godzilla moves

### 2.4. Danger Zone
- Draw transparent, pulsating red circle around Godzilla
- Update circle position as Godzilla moves
- Detect if user is inside Danger Zone
- Show warning if user is inside Danger Zone

## 3. "GTFO" Button: Panic-Powered Navigator
### 3.1. Button UI
- Add large red "GTFO" button to bottom of screen
- Style button for visibility and accessibility

### 3.2. Routing Logic
- Get user's current GPS location
- Predict Godzilla's path (mock logic)
- Calculate safe destination point
- Use Directions API to generate escape route
- Overlay route on map

### 3.3. Dynamic Re-routing
- Monitor Godzilla's location in real-time
- Detect if route is compromised
- Trigger rerouting and show notification

### 3.4. Traffic Layer
- Overlay live traffic data on map
- Indicate congested escape routes

## 4. AR Kaiju Viewer
### 4.1. AR Integration
- Add AR icon to map screen
- Set up AR view (use AR.js or similar)

### 4.2. Skyline Overlay
- Use camera and location data
- Render 3D Godzilla model at correct horizon position
- Scale model based on distance

### 4.3. Real-time Action
- Animate Godzilla model (walking, stomping, roaring)
- Update model position as Godzilla moves
- Handle close-up view (city-block-sized foot)

## 5. Google Maps APIs
- Integrate Maps SDK for Android/iOS (web equivalent)
- Implement custom overlays and markers
- Use Directions API for routing
- Use Geocoding API for address lookup

## 6. Polish & Testing
- Add sound effects (roar, stomp)
- Test on multiple devices
- Fix UI bugs and edge cases
- Write basic unit and integration tests
- Prepare for demo/deployment

---
Each bullet is a story point. Break down further if needed during sprint planning.
