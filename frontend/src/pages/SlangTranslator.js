import React, { useState } from 'react';
import { useMutation } from 'react-query';
import styled from 'styled-components';
import { Send, Languages, Loader, Sparkles, Volume2 } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import API_BASE_URL from '../config/api';
import { Card, ResultCard } from '../components/ui/Card';
import { Button, ChipButton } from '../components/ui/Button';
import { Input, TextArea, Select, FormGroup, Label } from '../components/ui/Input';

const Container = styled.div`
  max-width: 1000px;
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
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(102, 126, 234, 0.3) 0%, transparent 70%);
  border-radius: 50%;
  filter: blur(40px);
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: 800;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #fff 0%, #ffd700 100%);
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

const TranslatorCard = styled(Card)`
  margin-bottom: 3rem;
  position: relative;
  overflow: hidden;
`;

const InputSection = styled.div`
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

const InputContainer = styled.div`
  position: relative;
  margin-bottom: 2rem;
`;

const StyledTextArea = styled(TextArea)`
  min-height: 140px;
  font-size: 1.1rem;
  padding-right: 4rem;
`;

const SubmitButton = styled(Button)`
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  padding: 0.75rem;
  border-radius: 12px;
  min-width: auto;
`;

const ResultSection = styled(ResultCard)`
  .result-content {
    font-size: 1.1rem;
    
    .translation-header {
      display: flex;
      align-items: center;
      gap: 1rem;
      margin-bottom: 1.5rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid rgba(255, 255, 255, 0.2);
    }
    
    .translation-text {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 12px;
      padding: 1.5rem;
      margin: 1rem 0;
      border-left: 4px solid #ffd700;
    }
    
    .cultural-note {
      background: rgba(102, 126, 234, 0.1);
      border-radius: 12px;
      padding: 1.5rem;
      margin: 1rem 0;
      border-left: 4px solid #667eea;
    }
    
    .example-box {
      background: rgba(34, 197, 94, 0.1);
      border-radius: 12px;
      padding: 1.5rem;
      margin: 1rem 0;
      border-left: 4px solid #22c55e;
    }
  }
`;

const ExamplesSection = styled.div`
  margin-top: 4rem;
`;

const ExamplesTitle = styled.h2`
  color: white;
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 2rem;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const ExamplesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
`;

const ExampleCard = styled(Card)`
  cursor: pointer;
  transition: all 0.3s ease;
  padding: 1.5rem;
  
  &:hover {
    transform: translateY(-3px);
    background: rgba(255, 255, 255, 0.15);
  }
`;

const ExampleText = styled.div`
  color: white;
  font-weight: 700;
  margin-bottom: 0.75rem;
  font-size: 1.1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ExampleMeaning = styled.div`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
  line-height: 1.5;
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

function SlangTranslator() {
  const [text, setText] = useState('');
  const [city, setCity] = useState('delhi');
  const [result, setResult] = useState('');

  const translateMutation = useMutation(
    async ({ text, city }) => {
      const response = await axios.post(`${API_BASE_URL}/api/translate-slang`, { text, city });
      return response.data;
    },
    {
      onSuccess: (data) => {
        setResult(data.translation);
        toast.success('Translation completed!');
      },
      onError: (error) => {
        toast.error('Translation failed. Please try again.');
        console.error('Translation error:', error);
      }
    }
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) {
      toast.error('Please enter some text to translate');
      return;
    }
    translateMutation.mutate({ text: text.trim(), city });
  };

  const handleExampleClick = (exampleText) => {
    setText(exampleText);
  };

  const examples = {
    delhi: [
      { text: "Bhaiya, yeh theekha hai?", meaning: "Brother, is this okay? - Common way to confirm agreement" },
      { text: "Koi jugaad karo yaar", meaning: "Find some creative solution, friend - Delhi's problem-solving spirit" },
      { text: "Bindaas jao, tension mat lo", meaning: "Go carefree, don't take tension - Relaxed Delhi attitude" },
      { text: "Ghanta milega parking", meaning: "You won't get parking at all - Dismissive expression" },
      { text: "Bas kar yaar, kya scene hai?", meaning: "Stop it friend, what's happening? - Casual conversation" },
      { text: "Paisa vasool entertainment", meaning: "Worth the money entertainment - Value for money" }
    ],
    tamilnadu: [
      { text: "Semma taste da!", meaning: "Awesome taste! - Expressing appreciation for food" },
      { text: "Machi, vera level!", meaning: "Friend, it's next level! - Excitement about something amazing" },
      { text: "Traffic mokka da", meaning: "Traffic is boring/bad - Complaining about traffic" },
      { text: "Aama, seri da", meaning: "Yes, okay then - Simple agreement" },
      { text: "Enna da scene?", meaning: "What's the scene/situation? - Asking what's happening" },
      { text: "Chill pannu machi", meaning: "Relax friend - Telling someone to take it easy" }
    ]
  };

  return (
    <Container>
      <Header>
        <HeaderBackground />
        <Title>
          <Languages size={40} style={{ display: 'inline', marginRight: '1rem' }} />
          Slang Translator
        </Title>
        <Description>
          Decode local expressions and understand the cultural stories behind everyday phrases. 
          From Delhi's "jugaad" to Tamil Nadu's "semma" - we've got you covered!
        </Description>
      </Header>

      <TranslatorCard>
        {translateMutation.isLoading && (
          <LoadingOverlay>
            <LoadingContent>
              <Loader size={40} className="animate-spin" />
              <LoadingText>Translating with cultural context...</LoadingText>
            </LoadingContent>
          </LoadingOverlay>
        )}
        
        <form onSubmit={handleSubmit}>
          <InputSection>
            <Label>Select City</Label>
            <CitySelectContainer>
              <CityOption
                type="button"
                selected={city === 'delhi'}
                onClick={() => setCity('delhi')}
              >
                🏛️ Delhi
              </CityOption>
              <CityOption
                type="button"
                selected={city === 'tamilnadu'}
                onClick={() => setCity('tamilnadu')}
              >
                🏛️ Tamil Nadu
              </CityOption>
            </CitySelectContainer>

            <Label>Enter local phrase or slang</Label>
            <InputContainer>
              <StyledTextArea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={`Type any ${city === 'delhi' ? 'Delhi' : 'Tamil'} expression, slang, or phrase here...\n\nTry: "${city === 'delhi' ? 'Bhaiya, yeh theekha hai?' : 'Semma taste da!'}"`}
                disabled={translateMutation.isLoading}
              />
              <SubmitButton 
                type="submit" 
                disabled={translateMutation.isLoading || !text.trim()}
              >
                {translateMutation.isLoading ? (
                  <Loader size={16} className="animate-spin" />
                ) : (
                  <Send size={16} />
                )}
              </SubmitButton>
            </InputContainer>
          </InputSection>
        </form>

        {result && (
          <ResultSection>
            <div className="result-content">
              <div className="translation-header">
                <Sparkles size={24} color="#ffd700" />
                <h3 style={{ color: '#ffd700', margin: 0 }}>Translation & Cultural Context</h3>
              </div>
              <div dangerouslySetInnerHTML={{ 
                __html: result.replace(/\n/g, '<br/>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') 
              }} />
            </div>
          </ResultSection>
        )}
      </TranslatorCard>

      <ExamplesSection>
        <ExamplesTitle>
          <Volume2 size={28} />
          Try These Popular Expressions
        </ExamplesTitle>
        <ExamplesGrid>
          {examples[city]?.map((example, index) => (
            <ExampleCard 
              key={index} 
              onClick={() => handleExampleClick(example.text)}
            >
              <ExampleText>
                <span>💬</span>
                "{example.text}"
              </ExampleText>
              <ExampleMeaning>{example.meaning}</ExampleMeaning>
            </ExampleCard>
          ))}
        </ExamplesGrid>
      </ExamplesSection>
    </Container>
  );
}

export default SlangTranslator;