import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Activity, MapPin, Clock, Users, Zap } from 'lucide-react';
import WeatherWidget from './WeatherWidget';
import TransportWidget from './TransportWidget';

const DashboardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const LiveIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #22c55e;
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 1rem;
  
  .pulse {
    width: 8px;
    height: 8px;
    background: #22c55e;
    border-radius: 50%;
    animation: pulse 2s infinite;
  }
  
  @keyframes pulse {
    0% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(1.2); }
    100% { opacity: 1; transform: scale(1); }
  }
`;

const StatsCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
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
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
    animation: shimmer 3s infinite;
  }
  
  @keyframes shimmer {
    0% { left: -100%; }
    100% { left: 100%; }
  }
`;

const StatsHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
`;

const StatsIcon = styled.div`
  background: ${props => props.color || 'rgba(102, 126, 234, 0.2)'};
  border-radius: 12px;
  padding: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StatsTitle = styled.h3`
  margin: 0;
  font-size: 1.1rem;
  font-weight: 600;
`;

const StatsValue = styled.div`
  font-size: 2rem;
  font-weight: 800;
  color: #ffd700;
  margin-bottom: 0.5rem;
`;

const StatsDescription = styled.div`
  font-size: 0.9rem;
  opacity: 0.8;
  line-height: 1.4;
`;

const UpdateTime = styled.div`
  text-align: center;
  color: rgba(255, 255, 255, 0.6);
  font-size: 0.8rem;
  margin-top: 1rem;
`;

function LiveDashboard({ city, userLocation }) {
  const [stats, setStats] = useState({
    activeUsers: 0,
    responsesGenerated: 0,
    locationsTracked: 0,
    lastUpdate: new Date()
  });

  useEffect(() => {
    // Simulate real-time stats updates
    const interval = setInterval(() => {
      setStats(prev => ({
        activeUsers: Math.floor(Math.random() * 50) + 20,
        responsesGenerated: prev.responsesGenerated + Math.floor(Math.random() * 5) + 1,
        locationsTracked: Math.floor(Math.random() * 100) + 150,
        lastUpdate: new Date()
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <div>
      <LiveIndicator>
        <div className="pulse"></div>
        <Activity size={16} />
        Live Data Dashboard
      </LiveIndicator>
      
      <DashboardContainer>
        <WeatherWidget 
          city={city} 
          lat={userLocation?.lat} 
          lng={userLocation?.lng} 
        />
        
        <TransportWidget city={city} />
        
        <StatsCard>
          <StatsHeader>
            <StatsIcon color="rgba(34, 197, 94, 0.2)">
              <Users size={20} color="#22c55e" />
            </StatsIcon>
            <StatsTitle>Active Users</StatsTitle>
          </StatsHeader>
          <StatsValue>{stats.activeUsers}</StatsValue>
          <StatsDescription>
            People currently using the cultural guide across Delhi and Tamil Nadu
          </StatsDescription>
        </StatsCard>
        
        <StatsCard>
          <StatsHeader>
            <StatsIcon color="rgba(245, 158, 11, 0.2)">
              <Zap size={20} color="#f59e0b" />
            </StatsIcon>
            <StatsTitle>AI Responses</StatsTitle>
          </StatsHeader>
          <StatsValue>{stats.responsesGenerated}</StatsValue>
          <StatsDescription>
            Cultural insights and recommendations generated today
          </StatsDescription>
        </StatsCard>
        
        <StatsCard>
          <StatsHeader>
            <StatsIcon color="rgba(139, 92, 246, 0.2)">
              <MapPin size={20} color="#8b5cf6" />
            </StatsIcon>
            <StatsTitle>Locations</StatsTitle>
          </StatsHeader>
          <StatsValue>{stats.locationsTracked}</StatsValue>
          <StatsDescription>
            Restaurants, attractions, and cultural sites in our database
          </StatsDescription>
        </StatsCard>
        
        <StatsCard>
          <StatsHeader>
            <StatsIcon color="rgba(59, 130, 246, 0.2)">
              <Clock size={20} color="#3b82f6" />
            </StatsIcon>
            <StatsTitle>Real-Time</StatsTitle>
          </StatsHeader>
          <StatsValue>LIVE</StatsValue>
          <StatsDescription>
            Data updates every 2-5 minutes from various APIs and sources
          </StatsDescription>
        </StatsCard>
      </DashboardContainer>
      
      <UpdateTime>
        Last updated: {formatTime(stats.lastUpdate)}
      </UpdateTime>
    </div>
  );
}

export default LiveDashboard;