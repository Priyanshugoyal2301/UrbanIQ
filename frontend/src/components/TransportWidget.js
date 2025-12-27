import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Train, Bus, Clock, AlertCircle, CheckCircle, Users } from 'lucide-react';
import axios from 'axios';
import API_BASE_URL from '../config/api';

const TransportCard = styled.div`
  background: linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 1.5rem;
  color: white;
`;

const TransportHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  
  h3 {
    margin: 0;
    font-size: 1.2rem;
    font-weight: 600;
  }
`;

const StatusSection = styled.div`
  margin-bottom: 1.5rem;
`;

const StatusItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  margin-bottom: 0.75rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const StatusLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;

const StatusIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: ${props => 
    props.status === 'operational' ? 'rgba(34, 197, 94, 0.2)' :
    props.status === 'delayed' ? 'rgba(245, 158, 11, 0.2)' :
    'rgba(239, 68, 68, 0.2)'
  };
  color: ${props => 
    props.status === 'operational' ? '#22c55e' :
    props.status === 'delayed' ? '#f59e0b' :
    '#ef4444'
  };
`;

const StatusInfo = styled.div`
  .name {
    font-weight: 600;
    margin-bottom: 0.25rem;
  }
  
  .details {
    font-size: 0.85rem;
    opacity: 0.8;
  }
`;

const StatusBadge = styled.div`
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background: ${props => 
    props.status === 'operational' ? 'rgba(34, 197, 94, 0.2)' :
    props.status === 'delayed' ? 'rgba(245, 158, 11, 0.2)' :
    'rgba(239, 68, 68, 0.2)'
  };
  color: ${props => 
    props.status === 'operational' ? '#22c55e' :
    props.status === 'delayed' ? '#f59e0b' :
    '#ef4444'
  };
`;

const MetroLines = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 0.5rem;
  margin-top: 1rem;
`;

const MetroLine = styled.div`
  padding: 0.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  text-align: center;
  font-size: 0.8rem;
  
  .line-name {
    font-weight: 600;
    margin-bottom: 0.25rem;
  }
  
  .line-status {
    opacity: 0.8;
  }
`;

const CrowdIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  padding: 0.75rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  
  .crowd-level {
    font-weight: 600;
    color: ${props => 
      props.level === 'Low' ? '#22c55e' :
      props.level === 'Moderate' ? '#f59e0b' :
      props.level === 'High' ? '#f97316' :
      '#ef4444'
    };
  }
`;

const LoadingState = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  color: rgba(255, 255, 255, 0.7);
`;

function TransportWidget({ city }) {
  const [transport, setTransport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTransportStatus();
    const interval = setInterval(fetchTransportStatus, 2 * 60 * 1000); // Update every 2 minutes
    return () => clearInterval(interval);
  }, [city]);

  const fetchTransportStatus = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/api/transport-status/${city}`);
      setTransport(response.data);
      setError(null);
    } catch (err) {
      setError('Transport data unavailable');
      console.error('Transport fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'operational':
        return <CheckCircle size={16} />;
      case 'delayed':
        return <AlertCircle size={16} />;
      default:
        return <AlertCircle size={16} />;
    }
  };

  if (loading) {
    return (
      <TransportCard>
        <LoadingState>
          <div>Loading transport status...</div>
        </LoadingState>
      </TransportCard>
    );
  }

  if (error || !transport) {
    return (
      <TransportCard>
        <TransportHeader>
          <Train size={24} />
          <h3>Transport Status</h3>
        </TransportHeader>
        <div style={{ textAlign: 'center', opacity: 0.7 }}>
          {error || 'Transport data unavailable'}
        </div>
      </TransportCard>
    );
  }

  return (
    <TransportCard>
      <TransportHeader>
        <Train size={24} />
        <h3>{city === 'delhi' ? 'Delhi' : 'Chennai'} Transport</h3>
      </TransportHeader>

      <StatusSection>
        {transport.metro && (
          <StatusItem>
            <StatusLeft>
              <StatusIcon status={transport.metro.status}>
                {getStatusIcon(transport.metro.status)}
              </StatusIcon>
              <StatusInfo>
                <div className="name">Metro System</div>
                <div className="details">
                  {transport.metro.delays || 'Running on time'}
                </div>
              </StatusInfo>
            </StatusLeft>
            <StatusBadge status={transport.metro.status}>
              {transport.metro.status}
            </StatusBadge>
          </StatusItem>
        )}

        {transport.buses && (
          <StatusItem>
            <StatusLeft>
              <StatusIcon status={transport.buses.status}>
                <Bus size={16} />
              </StatusIcon>
              <StatusInfo>
                <div className="name">Bus Services</div>
                <div className="details">
                  Avg delay: {transport.buses.avgDelay}
                </div>
              </StatusInfo>
            </StatusLeft>
            <StatusBadge status={transport.buses.status}>
              {transport.buses.status}
            </StatusBadge>
          </StatusItem>
        )}
      </StatusSection>

      {transport.metro?.nextTrain && (
        <StatusItem>
          <StatusLeft>
            <Clock size={16} />
            <span>Next train in {transport.metro.nextTrain}</span>
          </StatusLeft>
        </StatusItem>
      )}

      {transport.metro?.crowdLevel && (
        <CrowdIndicator level={transport.metro.crowdLevel}>
          <Users size={16} />
          <span>Crowd Level: </span>
          <span className="crowd-level">{transport.metro.crowdLevel}</span>
        </CrowdIndicator>
      )}

      {transport.metro?.lines && city === 'delhi' && (
        <MetroLines>
          {transport.metro.lines.map((line, index) => (
            <MetroLine key={index}>
              <div className="line-name">{line.name}</div>
              <div className="line-status">
                {line.delay > 0 ? `+${line.delay}min` : 'On time'}
              </div>
            </MetroLine>
          ))}
        </MetroLines>
      )}
    </TransportCard>
  );
}

export default TransportWidget;