import React, { useState, useCallback, useRef } from 'react';
import styled from 'styled-components';
import { MapPin, Navigation, Clock, Star, ExternalLink } from 'lucide-react';

const MapContainer = styled.div`
  width: 100%;
  height: 400px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  position: relative;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MapPlaceholder = styled.div`
  text-align: center;
  color: white;
  padding: 2rem;
`;

const MapTitle = styled.h3`
  margin-bottom: 1rem;
  font-size: 1.5rem;
`;

const MapDescription = styled.p`
  margin-bottom: 2rem;
  opacity: 0.9;
  line-height: 1.6;
`;

const OpenMapButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  text-decoration: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.3);
    transform: translateY(-2px);
  }
`;

const MarkersGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
  margin-top: 1rem;
`;

const MarkerCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 1.5rem;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.15);
    transform: translateY(-2px);
  }
`;

const MarkerHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
`;

const MarkerName = styled.h4`
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
`;

const MarkerRating = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
  background: rgba(245, 158, 11, 0.2);
  padding: 0.25rem 0.5rem;
  border-radius: 12px;
  color: #f59e0b;
  font-weight: 600;
  font-size: 0.9rem;
`;

const MarkerInfo = styled.div`
  font-size: 0.9rem;
  opacity: 0.9;
  line-height: 1.5;
  
  .address {
    margin-bottom: 0.5rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .distance {
    color: #22c55e;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
`;

const ViewOnMapButton = styled.button`
  background: rgba(34, 197, 94, 0.2);
  border: 1px solid rgba(34, 197, 94, 0.3);
  color: #22c55e;
  border-radius: 8px;
  padding: 0.5rem 1rem;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  margin-top: 1rem;
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(34, 197, 94, 0.3);
  }
`;

function CulturalMap({ 
  center, 
  markers = [], 
  showDirections = false, 
  origin, 
  destination,
  onMarkerClick,
  city = 'delhi'
}) {
  const [selectedMarker, setSelectedMarker] = useState(null);

  const handleMarkerClick = (marker) => {
    setSelectedMarker(marker);
    if (onMarkerClick) {
      onMarkerClick(marker);
    }
  };

  const getGoogleMapsUrl = () => {
    if (showDirections && origin && destination) {
      return `https://www.google.com/maps/dir/${encodeURIComponent(origin)}/${encodeURIComponent(destination)}`;
    } else if (center) {
      return `https://www.google.com/maps/@${center.lat},${center.lng},15z`;
    } else {
      const defaultCenter = city === 'delhi' 
        ? { lat: 28.6139, lng: 77.2090 }
        : { lat: 13.0827, lng: 80.2707 };
      return `https://www.google.com/maps/@${defaultCenter.lat},${defaultCenter.lng},12z`;
    }
  };

  const getMarkerMapsUrl = (marker) => {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(marker.name)}&query_place_id=${marker.placeId || ''}`;
  };

  if (markers.length === 0) {
    return (
      <MapContainer>
        <MapPlaceholder>
          <MapPin size={48} style={{ marginBottom: '1rem' }} />
          <MapTitle>Interactive Map</MapTitle>
          <MapDescription>
            {showDirections 
              ? `Get directions from ${origin} to ${destination}`
              : `Explore ${city === 'delhi' ? 'Delhi' : 'Tamil Nadu'} locations`
            }
          </MapDescription>
          <OpenMapButton 
            href={getGoogleMapsUrl()} 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <ExternalLink size={20} />
            Open in Google Maps
          </OpenMapButton>
        </MapPlaceholder>
      </MapContainer>
    );
  }

  return (
    <div>
      <MapContainer>
        <MapPlaceholder>
          <Navigation size={48} style={{ marginBottom: '1rem' }} />
          <MapTitle>{markers.length} Locations Found</MapTitle>
          <MapDescription>
            Click on location cards below to view details, or open in Google Maps for navigation.
          </MapDescription>
          <OpenMapButton 
            href={getGoogleMapsUrl()} 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <ExternalLink size={20} />
            View All on Google Maps
          </OpenMapButton>
        </MapPlaceholder>
      </MapContainer>

      <MarkersGrid>
        {markers.map((marker, index) => (
          <MarkerCard 
            key={index}
            onClick={() => handleMarkerClick(marker)}
          >
            <MarkerHeader>
              <MarkerName>{marker.name}</MarkerName>
              {marker.rating && (
                <MarkerRating>
                  <Star size={14} fill="currentColor" />
                  {marker.rating}
                </MarkerRating>
              )}
            </MarkerHeader>
            
            <MarkerInfo>
              {marker.address && (
                <div className="address">
                  <MapPin size={14} />
                  {marker.address}
                </div>
              )}
              {marker.distanceText && (
                <div className="distance">
                  <Clock size={14} />
                  {marker.distanceText} away
                </div>
              )}
              {marker.description && (
                <div style={{ marginTop: '0.5rem' }}>
                  {marker.description}
                </div>
              )}
            </MarkerInfo>

            <ViewOnMapButton
              onClick={(e) => {
                e.stopPropagation();
                window.open(getMarkerMapsUrl(marker), '_blank');
              }}
            >
              <Navigation size={14} />
              View on Map
            </ViewOnMapButton>
          </MarkerCard>
        ))}
      </MarkersGrid>
    </div>
  );
}

export default CulturalMap;