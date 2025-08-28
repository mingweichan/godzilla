Here’s the plan for the "Godzilla Evacuation and Rampage Tracker" (G.E.A.R.T.) app.

## Core MVP Features
The MVP will focus on three core, visually exciting features that are all rendered on a Google Map interface.

1. The Live Map: Godzilla's "Tour of Destruction"
This is the main screen and the heart of the app. It's a live-updating Google Map.

Animated Godzilla Icon: We'll use a custom, animated map marker of Godzilla that walks in place. He'll be placed at his last known coordinates and will move across the map in near real-time. Tapping on him might play a short roar sound effect. 🔊

Path of Destruction: As Godzilla moves, he leaves a scorched, red-tinted polyline on the map. This visually represents the trail of chaos and serves as a history of his movement since emerging from Mt. Fuji.

Danger Zone: A large, transparent, pulsating red circle is drawn around Godzilla on the map. This is the "Stomp Zone." If you're inside it, you get a special warning.

2. The "GTFO" Button: Your Panic-Powered Navigator
This is the app's main call to action. It’s a big, red, impossible-to-miss button at the bottom of the screen.

Intelligent Routing: When a user hits "GTFO," the app uses their current GPS location and Godzilla's predicted path. Instead of just finding the fastest route to a safe point, it uses the Google Maps Directions API to find a route that actively steers the user away from Godzilla's projected trajectory.

Dynamic Re-routing: The app will continuously monitor Godzilla's location. If his path shifts and your escape route becomes compromised, the app will send a notification: "WARNING: Godzilla has changed direction! Rerouting you to safety."

Traffic Layer: The route will overlay on Google's live traffic data, showing you which escape routes are clogged with other terrified citizens.

3. AR Kaiju Viewer: "He's Right There!"
This is the killer fun feature. An icon on the map screen opens the AR view.

Skyline Overlay: Using the user's camera and location data, the app will render a to-scale 3D model of Godzilla on the horizon, positioned correctly based on his actual map coordinates.

Real-time Action: If he's 5km away, you'll see a massive figure walking menacingly on the skyline. If he's close, you'll be looking up at a city-block-sized foot. You can watch him stomp and roar right through your phone screen. This makes the threat feel incredibly personal and shareable.

## Google Maps Integration Explained
To make this happen, we'd lean heavily on the Google Maps Platform:

Maps SDK for Android/iOS: This is the foundation for displaying the main map, styling it (maybe a dark, "disaster" theme), and handling user gestures.

Custom Overlays & Markers: We'll use this to place our animated Godzilla icon, draw his destructive path (a Polyline), and render the pulsating "Danger Zone" (Circle).

Directions API: The core of the "GTFO" button. We'll feed it the user's location, a destination calculated to be safe, and a series of "avoid" waypoints based on Godzilla's predicted path to generate the escape route.

Geocoding API: This will allow users to type in an address (e.g., "my friend's apartment") to see how close Godzilla is to other locations, not just their own.