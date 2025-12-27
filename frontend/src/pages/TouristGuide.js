import React, { useState } from 'react';
import { useMutation } from 'react-query';
import styled from 'styled-components';
import { Map, Clock, Heart, Loader } from 'lucide-react';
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

const PlannerCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  padding: 2rem;
  margin-bottom: 2rem;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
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

const TextArea = styled.textarea`
  padding: 0.75rem;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 1rem;
  min-height: 100px;
  resize: vertical;

  &:focus {
    outline: none;
    border-color: #667eea;
  }

  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
  }
`;

const InterestsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
`;

const InterestChip = styled.button`
  background: ${props => props.selected ? '#667eea' : 'rgba(255, 255, 255, 0.1)'};
  border: 1px solid ${props => props.selected ? '#667eea' : 'rgba(255, 255, 255, 0.3)'};
  border-radius: 20px;
  padding: 0.5rem 1rem;
  color: white;
  cursor: pointer;
  transition: all 0.2s ease;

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

function TouristGuide() {
  const [formData, setFormData] = useState({
    city: 'delhi',
    duration: '',
    query: '',
    interests: []
  });
  const [result, setResult] = useState('');

  const itineraryMutation = useMutation(
    async (data) => {
      const response = await axios.post(`${API_BASE_URL}/api/tourist-guide`, data);
      return response.data;
    },
    {
      onSuccess: (data) => {
        setResult(data.itinerary);
        toast.success('Itinerary created!');
      },
      onError: (error) => {
        toast.error('Failed to create itinerary. Please try again.');
        console.error('Itinerary error:', error);
      }
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.query.trim()) {
      toast.error('Please describe what you want to explore');
      return;
    }
    itineraryMutation.mutate(formData);
  };

  const handleInterestToggle = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const interests = [
    'Historical Sites', 'Temples', 'Museums', 'Street Food', 'Markets',
    'Architecture', 'Gardens', 'Beaches', 'Hill Stations', 'Cultural Shows',
    'Photography', 'Shopping', 'Nightlife', 'Local Experiences'
  ];

  return (
    <Container>
      <Header>
        <Title>Tourist Guide</Title>
        <Description>
          Create personalized itineraries with cultural insights, local etiquette tips, 
          and authentic experiences tailored to your interests and time.
        </Description>
      </Header>

      <PlannerCard>
        <form onSubmit={handleSubmit}>
          <FormGrid>
            <FormGroup>
              <Label>City</Label>
              <Select 
                value={formData.city} 
                onChange={(e) => setFormData(prev => ({ ...prev, city: e.target.value }))}
              >
                <option value="delhi">Delhi</option>
                <option value="tamilnadu">Tamil Nadu</option>
              </Select>
            </FormGroup>

            <FormGroup>
              <Label>Duration</Label>
              <Select 
                value={formData.duration} 
                onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
              >
                <option value="">Select duration</option>
                <option value="half-day">Half Day (4 hours)</option>
                <option value="full-day">Full Day (8 hours)</option>
                <option value="2-days">2 Days</option>
                <option value="3-days">3 Days</option>
                <option value="week">1 Week</option>
                <option value="custom">Custom</option>
              </Select>
            </FormGroup>
          </FormGrid>

          <FormGroup style={{ marginBottom: '2rem' }}>
            <Label>What would you like to explore?</Label>
            <TextArea
              value={formData.query}
              onChange={(e) => setFormData(prev => ({ ...prev, query: e.target.value }))}
              placeholder="Describe your interests, must-see places, or specific experiences you're looking for..."
            />
          </FormGroup>

          <FormGroup style={{ marginBottom: '2rem' }}>
            <Label>Interests (Select all that apply)</Label>
            <InterestsGrid>
              {interests.map(interest => (
                <InterestChip
                  key={interest}
                  type="button"
                  selected={formData.interests.includes(interest)}
                  onClick={() => handleInterestToggle(interest)}
                >
                  {interest}
                </InterestChip>
              ))}
            </InterestsGrid>
          </FormGroup>

          <SubmitButton 
            type="submit" 
            disabled={itineraryMutation.isLoading}
          >
            {itineraryMutation.isLoading ? (
              <Loader size={20} className="animate-spin" />
            ) : (
              <Map size={20} />
            )}
            Create Itinerary
          </SubmitButton>
        </form>

        {result && (
          <ResultSection>
            <ResultTitle>
              <Map size={24} />
              Your Cultural Itinerary
            </ResultTitle>
            <div style={{ whiteSpace: 'pre-wrap' }}>{result}</div>
          </ResultSection>
        )}
      </PlannerCard>
    </Container>
  );
}

export default TouristGuide;