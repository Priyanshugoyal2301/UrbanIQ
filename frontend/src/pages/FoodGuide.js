import React, { useState, useEffect } from 'react';
import { useMutation } from 'react-query';
import styled from 'styled-components';
import { Utensils, MapPin, DollarSign, Flame, Loader, Star, Clock, Navigation } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import API_BASE_URL from '../config/api';
import { Card, ResultCard } from '../components/ui/Card';
import { Button, ChipButton } from '../components/ui/Button';
import { Input, Select, FormGroup, Label } from '../components/ui/Input';
import CulturalMap from '../components/GoogleMap';
import WeatherWidget from '../components/WeatherWidget';

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 4rem;
  color: white;
  position: relative;
`;

const HeaderBackground = styled.div`
  position: absolute;
  top: -2rem;
  left: 50%;
  transform: translateX(-50%);
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(245, 158, 11, 0.3) 0%, transparent 70%);
  border-radius: 50%;
  filter: blur(60px);
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #fff 0%, #f59e0b 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  position: relative;
  z-index: 1;
`;

const Description = styled.p`
  font-size: 1.2rem;
  opacity: 0.9;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.7;
  position: relative;
  z-index: 1;
`;

const MainContent = styled.div`
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 2rem;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const PreferencesCard = styled(Card)`
  position: relative;
  overflow: hidden;
`;

const LocationSection = styled.div`
  margin-bottom: 2rem;
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
`;

const LocationButton = styled(Button)`
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  margin-top: 1rem;
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const CitySelectContainer = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const CityOption = styled(ChipButton)`
  flex: 1;
  padding: 1rem;
  font-size: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const CheckboxGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
`;

const CheckboxLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: white;
  cursor: pointer;
  font-size: 0.9rem;
`;

const Checkbox = styled.input`
  accent-color: #f59e0b;
`;

const SubmitButton = styled(Button)`
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  margin: 0 auto;
  padding: 1rem 2rem;
  font-size: 1.1rem;
`;

const RestaurantGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const RestaurantCard = styled(Card)`
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-5px);
    background: rgba(255, 255, 255, 0.15);
  }
`;

const RestaurantHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
`;

const RestaurantName = styled.h3`
  margin: 0;
  color: white;
  font-size: 1.2rem;
  font-weight: 600;
`;

const RestaurantRating = styled.div`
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

const RestaurantInfo = styled.div`
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  line-height: 1.5;
  
  .address {
    margin-bottom: 0.5rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  
  .price-level {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.5rem;
  }
  
  .status {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 600;
    color: ${props => props.isOpen ? '#22c55e' : '#ef4444'};
  }
`;

const MapSection = styled.div`
  margin-top: 2rem;
`;

const LoadingOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 24px;
  z-index: 10;
`;

const LoadingContent = styled.div`
  text-align: center;
  color: white;
`;

const LoadingText = styled.div`
  margin-top: 1rem;
  font-weight: 600;
`;

function FoodGuide() {
  const [preferences, setPreferences] = useState({
    city: 'delhi',
    area: '',
    spiceLevel: '',
    budget: '',
    mealType: '',
    dietary: []
  });
  const [result, setResult] = useState('');
  const [restaurants, setRestaurants] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [mapMarkers, setMapMarkers] = useState([]);

  useEffect(() => {
    getUserLocation();
  }, []);

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(location);
          toast.success('Location detected! Getting nearby restaurants...');
        },
        (error) => {
          console.error('Location error:', error);
          // Set default locations
          const defaultLocation = preferences.city === 'delhi' 
            ? { lat: 28.6139, lng: 77.2090 }
            : { lat: 13.0827, lng: 80.2707 };
          setUserLocation(defaultLocation);
        }
      );
    }
  };

  const recommendMutation = useMutation(
    async (prefs) => {
      const requestData = {
        ...prefs,
        lat: userLocation?.lat,
        lng: userLocation?.lng
      };
      const response = await axios.post(`${API_BASE_URL}/api/food-recommendations`, requestData);
      return response.data;
    },
    {
      onSuccess: (data) => {
        setResult(data.recommendations);
        setRestaurants(data.nearbyRestaurants || []);
        
        // Create map markers
        const markers = (data.nearbyRestaurants || []).map(restaurant => ({
          lat: restaurant.location?.lat || userLocation?.lat,
          lng: restaurant.location?.lng || userLocation?.lng,
          name: restaurant.name,
          type: 'restaurant',
          rating: restaurant.rating,
          address: restaurant.address,
          isOpen: restaurant.isOpen
        }));
        setMapMarkers(markers);
        
        toast.success('Recommendations ready!');
      },
      onError: (error) => {
        toast.error('Failed to get recommendations. Please try again.');
        console.error('Recommendation error:', error);
      }
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    recommendMutation.mutate(preferences);
  };

  const handleDietaryChange = (dietary) => {
    setPreferences(prev => ({
      ...prev,
      dietary: prev.dietary.includes(dietary)
        ? prev.dietary.filter(d => d !== dietary)
        : [...prev.dietary, dietary]
    }));
  };

  const handleQuickFilter = (filterPrefs) => {
    setPreferences(prev => ({ ...prev, ...filterPrefs }));
    recommendMutation.mutate({ ...preferences, ...filterPrefs });
  };

  const getPriceSymbols = (level) => {
    return '₹'.repeat(level || 2);
  };

  const quickFilters = [
    {
      title: "Street Food Adventure",
      description: "Authentic local street snacks",
      prefs: { budget: 'low', mealType: 'snack' }
    },
    {
      title: "Spicy Challenge",
      description: "For those who love heat",
      prefs: { spiceLevel: 'high' }
    },
    {
      title: "Vegetarian Delights",
      description: "Pure veg recommendations",
      prefs: { dietary: ['vegetarian'] }
    },
    {
      title: "Budget Friendly",
      description: "Great taste, low cost",
      prefs: { budget: 'low' }
    }
  ];

  return (
    <Container>
      <Header>
        <HeaderBackground />
        <Title>
          <Utensils size={40} style={{ display: 'inline', marginRight: '1rem' }} />
          Dynamic Food Guide
        </Title>
        <Description>
          Discover authentic local cuisine with real-time restaurant data, live maps, 
          and personalized recommendations based on your location and preferences.
        </Description>
      </Header>

      <MainContent>
        <LeftColumn>
          <PreferencesCard>
            {recommendMutation.isLoading && (
              <LoadingOverlay>
                <LoadingContent>
                  <Loader size={40} className="animate-spin" />
                  <LoadingText>Finding perfect restaurants for you...</LoadingText>
                </LoadingContent>
              </LoadingOverlay>
            )}
            
            <form onSubmit={handleSubmit}>
              <LocationSection>
                <Label>📍 Your Location</Label>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9rem', margin: '0.5rem 0' }}>
                  {userLocation 
                    ? `Located at ${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)}`
                    : 'Location not detected'
                  }
                </p>
                <LocationButton type="button" onClick={getUserLocation}>
                  <Navigation size={16} />
                  Update Location
                </LocationButton>
              </LocationSection>

              <FormGroup>
                <Label>Select City</Label>
                <CitySelectContainer>
                  <CityOption
                    type="button"
                    selected={preferences.city === 'delhi'}
                    onClick={() => setPreferences(prev => ({ ...prev, city: 'delhi' }))}
                  >
                    🏛️ Delhi
                  </CityOption>
                  <CityOption
                    type="button"
                    selected={preferences.city === 'tamilnadu'}
                    onClick={() => setPreferences(prev => ({ ...prev, city: 'tamilnadu' }))}
                  >
                    🏛️ Tamil Nadu
                  </CityOption>
                </CitySelectContainer>
              </FormGroup>

              <FormGrid>
                <FormGroup>
                  <Label>Specific Area (Optional)</Label>
                  <Input
                    type="text"
                    placeholder="e.g., Chandni Chowk, Marina Beach"
                    value={preferences.area}
                    onChange={(e) => setPreferences(prev => ({ ...prev, area: e.target.value }))}
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Spice Level</Label>
                  <Select 
                    value={preferences.spiceLevel} 
                    onChange={(e) => setPreferences(prev => ({ ...prev, spiceLevel: e.target.value }))}
                  >
                    <option value="">Any</option>
                    <option value="mild">Mild</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="very-high">Very High</option>
                  </Select>
                </FormGroup>

                <FormGroup>
                  <Label>Budget</Label>
                  <Select 
                    value={preferences.budget} 
                    onChange={(e) => setPreferences(prev => ({ ...prev, budget: e.target.value }))}
                  >
                    <option value="">Any</option>
                    <option value="low">Budget (₹20-100)</option>
                    <option value="medium">Moderate (₹100-300)</option>
                    <option value="high">Premium (₹300+)</option>
                  </Select>
                </FormGroup>

                <FormGroup>
                  <Label>Meal Type</Label>
                  <Select 
                    value={preferences.mealType} 
                    onChange={(e) => setPreferences(prev => ({ ...prev, mealType: e.target.value }))}
                  >
                    <option value="">Any</option>
                    <option value="breakfast">Breakfast</option>
                    <option value="lunch">Lunch</option>
                    <option value="dinner">Dinner</option>
                    <option value="snack">Snack</option>
                    <option value="dessert">Dessert</option>
                  </Select>
                </FormGroup>
              </FormGrid>

              <FormGroup>
                <Label>Dietary Preferences</Label>
                <CheckboxGroup>
                  {['vegetarian', 'vegan', 'halal', 'jain', 'no-onion-garlic'].map(dietary => (
                    <CheckboxLabel key={dietary}>
                      <Checkbox
                        type="checkbox"
                        checked={preferences.dietary.includes(dietary)}
                        onChange={() => handleDietaryChange(dietary)}
                      />
                      {dietary.charAt(0).toUpperCase() + dietary.slice(1).replace('-', ' ')}
                    </CheckboxLabel>
                  ))}
                </CheckboxGroup>
              </FormGroup>

              <SubmitButton 
                type="submit" 
                disabled={recommendMutation.isLoading}
              >
                {recommendMutation.isLoading ? (
                  <Loader size={20} className="animate-spin" />
                ) : (
                  <Utensils size={20} />
                )}
                Get Live Recommendations
              </SubmitButton>
            </form>

            {result && (
              <ResultCard>
                <div className="result-content">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                    <Utensils size={24} color="#f59e0b" />
                    <h3 style={{ color: '#f59e0b', margin: 0 }}>AI Food Recommendations</h3>
                  </div>
                  <div dangerouslySetInnerHTML={{ 
                    __html: result.replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') 
                  }} />
                </div>
              </ResultCard>
            )}
          </PreferencesCard>

          {restaurants.length > 0 && (
            <Card>
              <h3 style={{ color: 'white', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={24} />
                Nearby Restaurants ({restaurants.length})
              </h3>
              <RestaurantGrid>
                {restaurants.map((restaurant, index) => (
                  <RestaurantCard key={index}>
                    <RestaurantHeader>
                      <RestaurantName>{restaurant.name}</RestaurantName>
                      {restaurant.rating && (
                        <RestaurantRating>
                          <Star size={14} fill="currentColor" />
                          {restaurant.rating}
                        </RestaurantRating>
                      )}
                    </RestaurantHeader>
                    <RestaurantInfo isOpen={restaurant.isOpen}>
                      {restaurant.address && (
                        <div className="address">
                          <MapPin size={14} />
                          {restaurant.address}
                        </div>
                      )}
                      {restaurant.priceLevel && (
                        <div className="price-level">
                          <DollarSign size={14} />
                          {getPriceSymbols(restaurant.priceLevel)}
                        </div>
                      )}
                      <div className="status">
                        <Clock size={14} />
                        {restaurant.isOpen ? 'Open Now' : 'Closed'}
                      </div>
                    </RestaurantInfo>
                  </RestaurantCard>
                ))}
              </RestaurantGrid>
            </Card>
          )}

          {mapMarkers.length > 0 && userLocation && (
            <MapSection>
              <Card>
                <h3 style={{ color: 'white', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Navigation size={24} />
                  Restaurant Locations
                </h3>
                <CulturalMap
                  center={userLocation}
                  markers={mapMarkers}
                  city={preferences.city}
                />
              </Card>
            </MapSection>
          )}
        </LeftColumn>

        <RightColumn>
          <WeatherWidget 
            city={preferences.city} 
            lat={userLocation?.lat} 
            lng={userLocation?.lng} 
          />
          
          <Card>
            <h3 style={{ color: 'white', marginBottom: '1.5rem' }}>Quick Filters</h3>
            {quickFilters.map((filter, index) => (
              <ChipButton
                key={index}
                onClick={() => handleQuickFilter(filter.prefs)}
                disabled={recommendMutation.isLoading}
                style={{ 
                  width: '100%', 
                  marginBottom: '0.75rem', 
                  textAlign: 'left',
                  padding: '1rem',
                  display: 'block'
                }}
              >
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>
                  {filter.title}
                </div>
                <div style={{ fontSize: '0.85rem', opacity: '0.8' }}>
                  {filter.description}
                </div>
              </ChipButton>
            ))}
          </Card>
        </RightColumn>
      </MainContent>
    </Container>
  );
}

export default FoodGuide;