import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer } from 'lucide-react';
import axios from 'axios';
import API_BASE_URL from '../config/api';

const WeatherCard = styled.div`
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 1.5rem;
  color: white;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, transparent 70%);
    animation: float 6s ease-in-out infinite;
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    50% { transform: translateY(-10px) rotate(180deg); }
  }
`;

const WeatherHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
  position: relative;
  z-index: 1;
`;

const CityName = styled.h3`
  margin: 0;
  font-size: 1.2rem;
  font-weight: 600;
  opacity: 0.9;
`;

const WeatherIcon = styled.div`
  font-size: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MainWeather = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  position: relative;
  z-index: 1;
`;

const Temperature = styled.div`
  font-size: 2.5rem;
  font-weight: 800;
  color: #ffd700;
`;

const Description = styled.div`
  font-size: 1rem;
  text-transform: capitalize;
  opacity: 0.9;
`;

const WeatherDetails = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 1rem;
  position: relative;
  z-index: 1;
`;

const DetailItem = styled.div`
  text-align: center;
  
  .icon {
    margin-bottom: 0.25rem;
    opacity: 0.8;
  }
  
  .value {
    font-weight: 600;
    font-size: 0.9rem;
  }
  
  .label {
    font-size: 0.7rem;
    opacity: 0.7;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
`;

const LoadingState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  color: rgba(255, 255, 255, 0.7);
`;

const ErrorState = styled.div`
  text-align: center;
  padding: 1rem;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.9rem;
`;

function WeatherWidget({ city, lat, lng }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchWeather();
    const interval = setInterval(fetchWeather, 10 * 60 * 1000); // Update every 10 minutes
    return () => clearInterval(interval);
  }, [city, lat, lng]);

  const fetchWeather = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/api/weather/${city}?lat=${lat}&lng=${lng}`);
      setWeather(response.data);
      setError(null);
    } catch (err) {
      setError('Weather data unavailable');
      console.error('Weather fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (iconCode, description) => {
    if (iconCode?.includes('01')) return <Sun size={32} />;
    if (iconCode?.includes('02') || iconCode?.includes('03')) return <Cloud size={32} />;
    if (iconCode?.includes('09') || iconCode?.includes('10')) return <CloudRain size={32} />;
    
    // Fallback based on description
    if (description?.includes('rain')) return <CloudRain size={32} />;
    if (description?.includes('cloud')) return <Cloud size={32} />;
    return <Sun size={32} />;
  };

  if (loading) {
    return (
      <WeatherCard>
        <LoadingState>
          <div>Loading weather...</div>
        </LoadingState>
      </WeatherCard>
    );
  }

  if (error || !weather) {
    return (
      <WeatherCard>
        <ErrorState>
          <div>{error || 'Weather data unavailable'}</div>
          <div style={{ marginTop: '0.5rem', fontSize: '0.8rem' }}>
            Showing {city === 'delhi' ? 'Delhi' : 'Chennai'} area
          </div>
        </ErrorState>
      </WeatherCard>
    );
  }

  return (
    <WeatherCard>
      <WeatherHeader>
        <CityName>{weather.city || city}</CityName>
        <WeatherIcon>
          {getWeatherIcon(weather.icon, weather.description)}
        </WeatherIcon>
      </WeatherHeader>
      
      <MainWeather>
        <Temperature>{weather.temperature}°C</Temperature>
        <Description>{weather.description}</Description>
      </MainWeather>
      
      <WeatherDetails>
        <DetailItem>
          <div className="icon">
            <Droplets size={16} />
          </div>
          <div className="value">{weather.humidity}%</div>
          <div className="label">Humidity</div>
        </DetailItem>
        
        <DetailItem>
          <div className="icon">
            <Wind size={16} />
          </div>
          <div className="value">{weather.windSpeed} m/s</div>
          <div className="label">Wind</div>
        </DetailItem>
        
        <DetailItem>
          <div className="icon">
            <Thermometer size={16} />
          </div>
          <div className="value">{weather.temperature}°</div>
          <div className="label">Feels Like</div>
        </DetailItem>
      </WeatherDetails>
    </WeatherCard>
  );
}

export default WeatherWidget;