import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { MessageCircle, Utensils, Map, Navigation, Languages, Users, Star, MapPin, Clock, Shield } from 'lucide-react';
import LiveDashboard from '../components/LiveDashboard';

const HomeContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
`;

const Hero = styled.section`
  text-align: center;
  padding: 4rem 0 6rem 0;
  position: relative;
`;

const HeroBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 30% 20%, rgba(102, 126, 234, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 70% 80%, rgba(118, 75, 162, 0.3) 0%, transparent 50%);
  pointer-events: none;
`;

const Title = styled.h1`
  font-size: 4rem;
  font-weight: 900;
  margin-bottom: 1.5rem;
  background: linear-gradient(135deg, #fff 0%, #f7fafc 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
  z-index: 1;

  @media (max-width: 768px) {
    font-size: 2.8rem;
  }
`;

const Subtitle = styled.p`
  font-size: 1.4rem;
  margin-bottom: 3rem;
  opacity: 0.9;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.7;
  color: white;
  position: relative;
  z-index: 1;
`;

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  padding: 1.25rem 2.5rem;
  border-radius: 50px;
  font-weight: 700;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
  position: relative;
  z-index: 1;
  
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 12px 35px rgba(102, 126, 234, 0.4);
  }
`;

const LiveSection = styled.section`
  margin: 4rem 0;
`;

const SectionTitle = styled.h2`
  color: white;
  font-size: 2.5rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 3rem;
  background: linear-gradient(135deg, #fff 0%, #22c55e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const StatsSection = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
  margin: 4rem 0;
`;

const StatCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    background: rgba(255, 255, 255, 0.15);
  }
`;

const StatNumber = styled.div`
  font-size: 2.5rem;
  font-weight: 900;
  color: #ffd700;
  margin-bottom: 0.5rem;
`;

const StatLabel = styled.div`
  color: white;
  font-weight: 600;
  opacity: 0.9;
`;

const FeaturesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin: 6rem 0;
`;

const FeatureCard = styled(Link)`
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 24px;
  padding: 2.5rem;
  text-decoration: none;
  color: white;
  transition: all 0.4s ease;
  display: flex;
  flex-direction: column;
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
    transition: left 0.6s;
  }

  &:hover {
    transform: translateY(-8px);
    background: rgba(255, 255, 255, 0.12);
    border-color: rgba(255, 255, 255, 0.25);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    
    &::before {
      left: 100%;
    }
  }
`;

const FeatureIcon = styled.div`
  background: linear-gradient(135deg, ${props => props.gradient || '#667eea, #764ba2'});
  border-radius: 20px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
  width: fit-content;
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
`;

const FeatureTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: white;
`;

const FeatureDescription = styled.p`
  opacity: 0.9;
  line-height: 1.7;
  font-size: 1.05rem;
  flex: 1;
`;

const FeatureBadge = styled.div`
  background: rgba(255, 215, 0, 0.2);
  color: #ffd700;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  margin-top: 1rem;
  width: fit-content;
`;

const CitiesSection = styled.section`
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(15px);
  border-radius: 24px;
  padding: 4rem;
  margin: 6rem 0;
  text-align: center;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 70%);
    animation: rotate 20s linear infinite;
  }
  
  @keyframes rotate {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;

const CitiesTitle = styled.h2`
  color: white;
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 2rem;
  position: relative;
  z-index: 1;
`;

const CitiesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
  margin-top: 3rem;
  position: relative;
  z-index: 1;
`;

const CityCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 20px;
  padding: 2.5rem;
  color: white;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    background: rgba(255, 255, 255, 0.15);
    border-color: rgba(255, 255, 255, 0.3);
  }
`;

const CityName = styled.h3`
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const CityFeatures = styled.ul`
  list-style: none;
  padding: 0;
  text-align: left;
`;

const CityFeature = styled.li`
  margin-bottom: 1rem;
  opacity: 0.9;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.05rem;
  
  &::before {
    content: '';
    width: 8px;
    height: 8px;
    background: #ffd700;
    border-radius: 50%;
    flex-shrink: 0;
  }
`;

function Home() {
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    // Get user location for live dashboard
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        (error) => {
          console.error('Location error:', error);
          // Set default location
          setUserLocation({ lat: 28.6139, lng: 77.2090 });
        }
      );
    }
  }, []);

  const features = [
    {
      icon: <Languages size={32} />,
      title: 'AI Slang Translator',
      description: 'Decode local expressions with real-time cultural context and AI-powered explanations.',
      path: '/slang',
      badge: 'AI Powered',
      gradient: '#667eea, #764ba2'
    },
    {
      icon: <Utensils size={32} />,
      title: 'Live Food Guide',
      description: 'Discover restaurants with real-time data, GPS location, ratings, and live availability.',
      path: '/food',
      badge: 'Live Data',
      gradient: '#fa709a, #fee140'
    },
    {
      icon: <Map size={32} />,
      title: 'Smart Tourist Guide',
      description: 'Interactive maps, live events, weather-aware suggestions, and cultural insights.',
      path: '/tourist',
      badge: 'Interactive',
      gradient: '#4facfe, #00f2fe'
    },
    {
      icon: <Navigation size={32} />,
      title: 'Real-Time Commute',
      description: 'Live traffic data, metro status, route optimization, and transport updates.',
      path: '/commute',
      badge: 'Live Traffic',
      gradient: '#43e97b, #38f9d7'
    },
    {
      icon: <MessageCircle size={32} />,
      title: 'Cultural Chat AI',
      description: 'Context-aware conversations with cultural knowledge and real-time information.',
      path: '/chat',
      badge: 'Smart AI',
      gradient: '#fa709a, #fee140'
    },
    {
      icon: <Users size={32} />,
      title: 'Live Community',
      description: 'Real-time user activity, shared experiences, and community-driven insights.',
      path: '/chat',
      badge: 'Community',
      gradient: '#667eea, #764ba2'
    }
  ];

  const stats = [
    { number: '2', label: 'Cities Covered' },
    { number: '500+', label: 'Live Locations' },
    { number: '24/7', label: 'Real-Time Data' },
    { number: 'AI', label: 'Powered' }
  ];

  return (
    <HomeContainer>
      <Hero>
        <HeroBackground />
        <Title>Your Live Cultural Guide</Title>
        <Subtitle>
          Experience Delhi and Tamil Nadu with real-time data, AI-powered insights, 
          live maps, weather updates, and dynamic cultural recommendations.
        </Subtitle>
        <CTAButton to="/chat">
          <MessageCircle size={20} />
          Start Live Experience
        </CTAButton>
      </Hero>

      <LiveSection>
        <SectionTitle>🔴 Live Dashboard</SectionTitle>
        <LiveDashboard 
          city="delhi" 
          userLocation={userLocation}
        />
      </LiveSection>

      <StatsSection>
        {stats.map((stat, index) => (
          <StatCard key={index}>
            <StatNumber>{stat.number}</StatNumber>
            <StatLabel>{stat.label}</StatLabel>
          </StatCard>
        ))}
      </StatsSection>

      <FeaturesGrid>
        {features.map((feature, index) => (
          <FeatureCard key={index} to={feature.path}>
            <FeatureIcon gradient={feature.gradient}>
              {feature.icon}
            </FeatureIcon>
            <FeatureTitle>{feature.title}</FeatureTitle>
            <FeatureDescription>{feature.description}</FeatureDescription>
            <FeatureBadge>{feature.badge}</FeatureBadge>
          </FeatureCard>
        ))}
      </FeaturesGrid>

      <CitiesSection>
        <CitiesTitle>Live City Data</CitiesTitle>
        <CitiesGrid>
          <CityCard>
            <CityName>
              <MapPin size={24} color="#ffd700" />
              Delhi
            </CityName>
            <CityFeatures>
              <CityFeature>Real-time Metro status (8M+ daily riders)</CityFeature>
              <CityFeature>Live weather and traffic updates</CityFeature>
              <CityFeature>500+ restaurants with live data</CityFeature>
              <CityFeature>Cultural events and festivals</CityFeature>
              <CityFeature>Interactive maps and navigation</CityFeature>
            </CityFeatures>
          </CityCard>
          
          <CityCard>
            <CityName>
              <MapPin size={24} color="#ffd700" />
              Tamil Nadu
            </CityName>
            <CityFeatures>
              <CityFeature>Chennai Metro live updates</CityFeature>
              <CityFeature>Temple timings and cultural events</CityFeature>
              <CityFeature>Authentic South Indian restaurants</CityFeature>
              <CityFeature>Regional festivals and celebrations</CityFeature>
              <CityFeature>Classical arts and performances</CityFeature>
            </CityFeatures>
          </CityCard>
        </CitiesGrid>
      </CitiesSection>
    </HomeContainer>
  );
}

export default Home;