import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'react-hot-toast';
import styled from 'styled-components';

import Header from './components/Header';
import Home from './pages/Home';
import SlangTranslator from './pages/SlangTranslator';
import FoodGuide from './pages/FoodGuide';
import TouristGuide from './pages/TouristGuide';
import CommuteHelper from './pages/CommuteHelper';
import Chat from './pages/Chat';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
`;

const MainContent = styled.main`
  padding-top: 80px;
  min-height: calc(100vh - 80px);
`;

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AppContainer>
          <Header />
          <MainContent>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/slang" element={<SlangTranslator />} />
              <Route path="/food" element={<FoodGuide />} />
              <Route path="/tourist" element={<TouristGuide />} />
              <Route path="/commute" element={<CommuteHelper />} />
              <Route path="/chat" element={<Chat />} />
            </Routes>
          </MainContent>
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
            }}
          />
        </AppContainer>
      </Router>
    </QueryClientProvider>
  );
}

export default App;