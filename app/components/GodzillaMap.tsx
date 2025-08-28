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
  const apiKey =
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ||
    process.env.GOOGLE_MAPS_API_KEY ||
    '';

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: apiKey,
  });

  // Godzilla's movement animation from Mt. Fuji to Tokyo
  const [godzillaPosition, setGodzillaPosition] = useState(mtFuji);
  const [progress, setProgress] = useState(0); // 0 = Mt. Fuji, 1 = Tokyo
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

  useEffect(() => {
    const moveInterval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 0.01; // Much faster movement (1% per interval)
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
    }, 100); // Update every 100ms

    return () => clearInterval(moveInterval);
  }, []);

  // Simple animation: alternate between two icons every 500ms
  const godzillaIcons = [
    'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"%3E%3Ctext x="24" y="30" font-size="30" text-anchor="middle"%3E🦕%3C/text%3E%3C/svg%3E', // Dinosaur emoji as SVG
    'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48"%3E%3Ctext x="24" y="30" font-size="30" text-anchor="middle"%3E🦖%3C/text%3E%3C/svg%3E', // T-Rex emoji as SVG
  ];
  const [iconIdx, setIconIdx] = useState(0);
  const [pulseOpacity, setPulseOpacity] = useState(0.3); // For pulsating effect
  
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
    }, 1000); // Pulse every second
    return () => clearInterval(pulseInterval);
  }, []);

  // Play roar sound on marker click
  const playRoar = () => {
    console.log('Godzilla marker clicked!');
    const audio = new window.Audio('/roar.mp3'); // Add roar.mp3 to public/
    audio.play();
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

  // Check if user is in danger zone
  const isInDangerZone = userLocation ? 
    window.google && window.google.maps.geometry ? 
      window.google.maps.geometry.spherical.computeDistanceBetween(
        new window.google.maps.LatLng(userLocation.lat, userLocation.lng),
        new window.google.maps.LatLng(godzillaPosition.lat, godzillaPosition.lng)
      ) <= 30000 : false : false;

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
        radius={30000} // 30km danger zone
        options={{
          fillColor: '#ff0080',
          fillOpacity: pulseOpacity * 0.3,
          strokeColor: '#ff0080',
          strokeOpacity: 0.8,
          strokeWeight: 3,
        }}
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
            url: 'data:image/svg+xml;charset=UTF-8,%3Csvg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32"%3E%3Ccircle cx="16" cy="16" r="12" fill="%2300ffff" stroke="%23ffffff" stroke-width="2" filter="url(%23glow)"/%3E%3Cdefs%3E%3Cfilter id="glow"%3E%3CfegaussianBlur stdDeviation="3" result="coloredBlur"/%3E%3Cfemorphology in="SourceAlpha" result="dilated" operator="dilate" radius="2"/%3E%3C/filter%3E%3C/defs%3E%3C/svg%3E',
            scaledSize: new window.google.maps.Size(32, 32),
            anchor: new window.google.maps.Point(16, 16),
          }}
          title="Your location"
        />
      )}
      
      {/* Escape route directions */}
      {directions && <DirectionsRenderer directions={directions} />}
      
      {/* Path, danger zone will go here */}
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
          animation: isInDangerZone ? 'neonPulse 0.8s infinite' : 'none',
          opacity: !userLocation ? 0.5 : 1,
          textShadow: `0 0 10px ${isInDangerZone ? '#ff0080' : '#00ffff'}`,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)',
        }}
      >
        {isEscaping ? '&gt;&gt;&gt; CALCULATING &lt;&lt;&lt;' : '&gt;&gt;&gt; GTFO &lt;&lt;&lt;'}
      </button>
    </div>
    
    <style jsx>{`
      @keyframes neonPulse {
        0%, 100% { 
          transform: translateX(-50%) scale(1);
          box-shadow: 0 0 30px #ff0080, inset 0 0 20px rgba(255, 0, 128, 0.2);
        }
        50% { 
          transform: translateX(-50%) scale(1.02);
          box-shadow: 0 0 50px #ff0080, 0 0 80px #ff0080, inset 0 0 30px rgba(255, 0, 128, 0.4);
        }
      }
      
      @keyframes cyberGlow {
        0%, 100% { text-shadow: 0 0 10px #00ffff, 0 0 20px #00ffff; }
        50% { text-shadow: 0 0 20px #00ffff, 0 0 30px #00ffff, 0 0 40px #00ffff; }
      }
    `}</style>
    </>
  );
}
