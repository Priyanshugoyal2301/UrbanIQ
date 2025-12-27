import React, { useState } from 'react';
import { useMutation } from 'react-query';
import styled from 'styled-components';
import { Navigation, Clock, MapPin, Loader } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import API_BASE_URL from '../config/api';

const Container = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 3rem;
  color: white;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
`;

const Description = styled.p`
  font-size: 1.1rem;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const CommuteCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 2rem;
`;

const RouteForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const LocationRow = styled.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 1rem;
  align-items: end;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.label`
  color: white;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

const Input = styled.input`
  padding: 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #667eea;
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }
`;

const Select = styled.select`
  padding: 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 1rem;

  &:focus {
    outline: none;
    border-color: #667eea;
  }

  option {
    background: #2d3748;
    color: white;
  }
`;

const SwapButton = styled.button`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: rotate(180deg);
  }
`;

const PreferencesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const PreferenceChip = styled.button`
  background: ${props => props.selected ? '#667eea' : 'rgba(255, 255, 255, 0.1)'};
  border: 1px solid ${props => props.selected ? '#667eea' : 'rgba(255, 255, 255, 0.3)'};
  border-radius: 8px;
  padding: 0.75rem;
  color: white;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;

  &:hover {
    background: ${props => props.selected ? '#5a67d8' : 'rgba(255, 255, 255, 0.2)'};
  }
`;

const SubmitButton = styled.button`
  background: #667eea;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 1rem 2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.2s ease;
  margin: 0 auto;

  &:hover:not(:disabled) {
    background: #5a67d8;
    transform: translateY(-1px);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const ResultSection = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  padding: 2rem;
  color: white;
  line-height: 1.6;
`;

const ResultTitle = styled.h3`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  color: #ffd700;
  font-size: 1.5rem;
`;

function CommuteHelper() {
  const [routeData, setRouteData] = useState({
    from: '',
    to: '',
    city: 'delhi',
    time: '',
    preferences: []
  });
  const [result, setResult] = useState('');

  const routeMutation = useMutation(
    async (data) => {
      const response = await axios.post(`${API_BASE_URL}/api/commute-help`, data);
      return response.data;
    },
    {
      onSuccess: (data) => {
        setResult(data.advice);
        toast.success('Route suggestions ready!');
      },
      onError: (error) => {
        toast.error('Failed to get route suggestions. Please try again.');
        console.error('Route error:', error);
      }
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!routeData.from.trim() || !routeData.to.trim()) {
      toast.error('Please enter both starting point and destination');
      return;
    }
    routeMutation.mutate(routeData);
  };

  const handleSwapLocations = () => {
    setRouteData(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }));
  };

  const handlePreferenceToggle = (preference) => {
    setRouteData(prev => ({
      ...prev,
      preferences: prev.preferences.includes(preference)
        ? prev.preferences.filter(p => p !== preference)
        : [...prev.preferences, preference]
    }));
  };

  const preferences = [
    { id: 'fastest', label: 'Fastest Route', desc: 'Minimize travel time' },
    { id: 'cheapest', label: 'Most Economical', desc: 'Lowest cost option' },
    { id: 'comfortable', label: 'Most Comfortable', desc: 'AC, less crowded' },
    { id: 'avoid-traffic', label: 'Avoid Traffic', desc: 'Skip congested areas' },
    { id: 'metro-preferred', label: 'Prefer Metro', desc: 'Use metro when possible' },
    { id: 'walking-friendly', label: 'Walking Friendly', desc: 'Minimal walking distance' }
  ];

  return (
    <Container>
      <Header>
        <Title>Commute Helper</Title>
        <Description>
          Get smart route suggestions with real-time insights, cultural tips, 
          and local knowledge to navigate like a pro.
        </Description>
      </Header>

      <CommuteCard>
        <RouteForm onSubmit={handleSubmit}>
          <LocationRow>
            <FormGroup>
              <Label>From</Label>
              <Input
                type="text"
                placeholder="Starting location (e.g., Connaught Place)"
                value={routeData.from}
                onChange={(e) => setRouteData(prev => ({ ...prev, from: e.target.value }))}
              />
            </FormGroup>

            <SwapButton type="button" onClick={handleSwapLocations}>
              ⇄
            </SwapButton>

            <FormGroup>
              <Label>To</Label>
              <Input
                type="text"
                placeholder="Destination (e.g., Red Fort)"
                value={routeData.to}
                onChange={(e) => setRouteData(prev => ({ ...prev, to: e.target.value }))}
              />
            </FormGroup>
          </LocationRow>

          <PreferencesGrid>
            <FormGroup>
              <Label>City</Label>
              <Select 
                value={routeData.city} 
                onChange={(e) => setRouteData(prev => ({ ...prev, city: e.target.value }))}
              >
                <option value="delhi">Delhi</option>
                <option value="tamilnadu">Tamil Nadu</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Travel Time</Label>
              <Input
                type="datetime-local"
                value={routeData.time}
                onChange={(e) => setRouteData(prev => ({ ...prev, time: e.target.value }))}
              />
            </FormGroup>
          </PreferencesGrid>

          <FormGroup>
            <Label>Travel Preferences</Label>
            <PreferencesGrid>
              {preferences.map(pref => (
                <PreferenceChip
                  key={pref.id}
                  type="button"
                  selected={routeData.preferences.includes(pref.id)}
                  onClick={() => handlePreferenceToggle(pref.id)}
                >
                  <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>
                    {pref.label}
                  </div>
                  <div style={{ fontSize: '0.85rem', opacity: '0.8' }}>
                    {pref.desc}
                  </div>
                </PreferenceChip>
              ))}
            </PreferencesGrid>
          </FormGroup>

          <SubmitButton 
            type="submit" 
            disabled={routeMutation.isLoading}
          >
            {routeMutation.isLoading ? (
              <Loader size={20} className="animate-spin" />
            ) : (
              <Navigation size={20} />
            )}
            Get Route Suggestions
          </SubmitButton>
        </RouteForm>

        {result && (
          <ResultSection>
            <ResultTitle>
              <Navigation size={24} />
              Route Recommendations
            </ResultTitle>
            <div style={{ whiteSpace: 'pre-wrap' }}>{result}</div>
          </ResultSection>
        )}
      </CommuteCard>
    </Container>
  );
}

export default CommuteHelper;