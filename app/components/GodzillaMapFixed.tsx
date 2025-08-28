'use client'

import { GoogleMap, Marker, Circle, DirectionsRenderer, useJsApiLoader } from '@react-google-maps/api';
import { useState, useEffect } from 'react';

const center = { lat: 35.6895, lng: 139.6917 }; // Tokyo - map center
const mtFuji = { lat: 35.3606, lng: 138.7274 }; // Mt. Fuji - Godzilla starts here
const tokyo = { lat: 35.6895, lng: 139.6917 }; // Tokyo - Godzilla's destination
const mapContainerStyle = { width: '100vw', height: '100vh', maxWidth: '100%', maxHeight: '100vh' };

const mapOptions = {
  styles: [
    { elementType: 'geometry', stylers: [{ color: '#0a0a0a' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#0a0a0a' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#00ffff' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#001122' }] },
    { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#1a1a2e' }] },
    { featureType: 'road', elementType: 'labels.text.fill', stylers: [{ color: '#00ff88' }] },
    { featureType: 'poi', elementType: 'geometry', stylers: [{ color: '#16213e' }] },
    { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#ff0080' }] },
    { featureType: 'administrative', elementType: 'geometry.stroke', stylers: [{ color: '#00ffff' }] },
    { featureType: 'landscape', elementType: 'geometry', stylers: [{ color: '#0f0f23' }] },
  ],
  disableDefaultUI: true,
};

export default function GodzillaMap() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: apiKey,
  });

  // Godzilla's movement animation from Mt. Fuji to Tokyo
  const [godzillaPosition, setGodzillaPosition] = useState(mtFuji);
  const [progress, setProgress] = useState(0);
  const [userLocation, setUserLocation] = useState(null);
  const [directions, setDirections] = useState(null);
  const [isEscaping, setIsEscaping] = useState(false);

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (error) => {
          console.log('Could not get user location:', error);
        }
      );
    }
  }, []);

  // Godzilla movement
  useEffect(() => {
    const moveInterval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 0.01; // Fast movement
        if (newProgress >= 1) {
          clearInterval(moveInterval);
          return 1;
        }
        
        // Linear interpolation between Mt. Fuji and Tokyo
        const newLat = mtFuji.lat + (tokyo.lat - mtFuji.lat) * newProgress;
        const newLng = mtFuji.lng + (tokyo.lng - mtFuji.lng) * newProgress;
        
        setGodzillaPosition({ lat: newLat, lng: newLng });
        return newProgress;
      });
    }, 100);

    return () => clearInterval(moveInterval);
  }, []);

  // Godzilla icon animation
  const godzillaIcons = [
    'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"%3E%3Ctext x="24" y="30" font-size="30" text-anchor="middle"%3E🦕%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"%3E%3Ctext x="24" y="30" font-size="30" text-anchor="middle"%3E🦖%3C/text%3E%3C/svg%3E',
  ];
  const [iconIdx, setIconIdx] = useState(0);
  const [pulseOpacity, setPulseOpacity] = useState(0.3);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setIconIdx((i) => (i + 1) % godzillaIcons.length);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  // Pulsating danger zone effect
  useEffect(() => {
    const pulseInterval = setInterval(() => {
      setPulseOpacity((prev) => (prev === 0.3 ? 0.1 : 0.3));
    }, 1000);
    return () => clearInterval(pulseInterval);
  }, []);

  // Play roar sound on marker click
  const playRoar = () => {
    console.log('Godzilla marker clicked!');
    // Optional: add roar sound
  };

  // Calculate escape route away from Godzilla
  const handleGTFO = () => {
    if (!userLocation || !window.google) return;
    
    setIsEscaping(true);
    
    // Calculate safe destination (opposite direction from Godzilla)
    const distanceFromGodzilla = 50000; // 50km away from Godzilla
    const angleToGodzilla = Math.atan2(
      godzillaPosition.lng - userLocation.lng,
      godzillaPosition.lat - userLocation.lat
    );
    const escapeAngle = angleToGodzilla + Math.PI; // Opposite direction
    
    const safeLat = userLocation.lat + (distanceFromGodzilla / 111320) * Math.cos(escapeAngle);
    const safeLng = userLocation.lng + (distanceFromGodzilla / (111320 * Math.cos(userLocation.lat * Math.PI / 180))) * Math.sin(escapeAngle);
    
    const directionsService = new window.google.maps.DirectionsService();
    
    directionsService.route({
      origin: userLocation,
      destination: { lat: safeLat, lng: safeLng },
      travelMode: window.google.maps.TravelMode.DRIVING,
    }, (result, status) => {
      if (status === window.google.maps.DirectionsStatus.OK) {
        setDirections(result);
      }
      setIsEscaping(false);
    });
  };

  // Check if user is in danger zone (simplified version)
  const isInDangerZone = userLocation ? 
    Math.abs(userLocation.lat - godzillaPosition.lat) < 0.3 && 
    Math.abs(userLocation.lng - godzillaPosition.lng) < 0.3 : false;

  if (!isLoaded) return <div>Loading Map...</div>;

  return (
    <>
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={center}
        zoom={7}
        options={mapOptions}
      >
        {/* Danger Zone - Neon pulsating circle around Godzilla */}
        <Circle
          center={godzillaPosition}
          radius={30000}
          options={{
            fillColor: '#ff0080',
            fillOpacity: pulseOpacity * 0.3,
            strokeColor: '#ff0080',
            strokeOpacity: 0.8,
            strokeWeight: 3,
          }}
        />

        {/* Mt. Fuji Erupting Marker */}
        <Marker
          position={mtFuji}
          icon={{
            url: 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"%3E%3Ctext x="20" y="25" font-size="24" text-anchor="middle"%3E🌋%3C/text%3E%3C/svg%3E',
            scaledSize: new window.google.maps.Size(40, 40),
            anchor: new window.google.maps.Point(20, 40),
          }}
          title="Mt. Fuji - Godzilla's Origin"
        />

        <Marker
          position={godzillaPosition}
          icon={{
            url: godzillaIcons[iconIdx],
            scaledSize: new window.google.maps.Size(48, 48),
            anchor: new window.google.maps.Point(24, 48),
          }}
          onClick={playRoar}
          title="Godzilla is here!"
        />
        
        {/* User location marker - Neon blue */}
        {userLocation && (
          <Marker
            position={userLocation}
            icon={{
              url: 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"%3E%3Ccircle cx="16" cy="16" r="12" fill="%2300ffff" stroke="%23ffffff" stroke-width="2"/%3E%3C/svg%3E',
              scaledSize: new window.google.maps.Size(32, 32),
              anchor: new window.google.maps.Point(16, 16),
            }}
            title="Your location"
          />
        )}
        
        {/* Escape route directions */}
        {directions && <DirectionsRenderer directions={directions} />}
      </GoogleMap>
      
      {/* GTFO Button - Futuristic neon style */}
      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10,
        }}
      >
        <button
          onClick={handleGTFO}
          disabled={!userLocation || isEscaping}
          style={{
            background: isInDangerZone 
              ? 'linear-gradient(45deg, #ff0080, #ff4040)' 
              : 'linear-gradient(45deg, #00ffff, #0080ff)',
            color: '#000',
            border: `2px solid ${isInDangerZone ? '#ff0080' : '#00ffff'}`,
            padding: '1rem 2rem',
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            fontWeight: 900,
            fontFamily: 'monospace',
            borderRadius: '0',
            cursor: userLocation ? 'pointer' : 'not-allowed',
            boxShadow: isInDangerZone 
              ? '0 0 30px #ff0080, inset 0 0 20px rgba(255, 0, 128, 0.2)' 
              : '0 0 30px #00ffff, inset 0 0 20px rgba(0, 255, 255, 0.2)',
            opacity: !userLocation ? 0.5 : 1,
            textShadow: `0 0 10px ${isInDangerZone ? '#ff0080' : '#00ffff'}`,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)',
          }}
        >
          {isEscaping ? 'CALCULATING...' : 'GTFO!'}
        </button>
      </div>
    </>
  );
}
