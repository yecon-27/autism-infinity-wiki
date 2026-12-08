import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { useTranslation } from '@/hooks/useTranslation';
import {
  Settings,
  RotateCcw,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Star,
  Trophy,
  Brain
} from 'lucide-react';

interface GameCard {
  id: number;
  symbol: string;
  color: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface GameSettings {
  gridSize: number;
  soundEnabled: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
  fontSize: number;
}

const NeuroInclusiveGame: React.FC = () => {
  const { t } = useTranslation();
  const [cards, setCards] = useState<GameCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [moves, setMoves] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState<GameSettings>({
    gridSize: 4,
    soundEnabled: true,
    reducedMotion: false,
    highContrast: false,
    fontSize: 16
  });

  const symbols = ['🌸', '🌺', '🌻', '🌷', '🌹', '🌼', '🦋', '🌿', '🌱', '🍀', '🌳', '🌲'];
  const colors = [
    'hsl(var(--primary))',
    'hsl(var(--secondary))',
    'hsl(var(--warm))',
    'hsl(var(--accent))',
    'hsl(175 60% 60%)',
    'hsl(190 50% 65%)'
  ];

  const initializeGame = useCallback(() => {
    const totalPairs = (settings.gridSize * settings.gridSize) / 2;
    const selectedSymbols = symbols.slice(0, totalPairs);
    const selectedColors = colors.slice(0, totalPairs);
    
    const gameCards: GameCard[] = [];
    
    selectedSymbols.forEach((symbol, index) => {
      const color = selectedColors[index % selectedColors.length];
      gameCards.push(
        { id: index * 2, symbol, color, isFlipped: false, isMatched: false },
        { id: index * 2 + 1, symbol, color, isFlipped: false, isMatched: false }
      );
    });
    
    // Shuffle cards
    for (let i = gameCards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [gameCards[i], gameCards[j]] = [gameCards[j], gameCards[i]];
    }
    
    setCards(gameCards);
    setFlippedCards([]);
    setMatchedPairs(0);
    setMoves(0);
    setGameCompleted(false);
  }, [settings.gridSize]);

  const handleCardClick = useCallback((cardId: number) => {
    if (!gameStarted || flippedCards.length >= 2) return;
    
    const card = cards.find(c => c.id === cardId);
    if (!card || card.isFlipped || card.isMatched) return;
    
    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);
    
    setCards(prev => prev.map(c => 
      c.id === cardId ? { ...c, isFlipped: true } : c
    ));
    
    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1);
      
      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);
      
      if (firstCard && secondCard && firstCard.symbol === secondCard.symbol) {
        // Match found
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            c.id === firstId || c.id === secondId 
              ? { ...c, isMatched: true }
              : c
          ));
          setMatchedPairs(prev => prev + 1);
          setFlippedCards([]);
          
          if (settings.soundEnabled) {
            // Play success sound (placeholder for actual sound implementation)
            console.log('🎵 Match sound');
          }
        }, 800);
      } else {
        // No match
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            c.id === firstId || c.id === secondId 
              ? { ...c, isFlipped: false }
              : c
          ));
          setFlippedCards([]);
        }, 1200);
      }
    }
  }, [cards, flippedCards, gameStarted, settings.soundEnabled]);

  const handleKeyPress = useCallback((event: KeyboardEvent, cardId: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleCardClick(cardId);
    }
  }, [handleCardClick]);

  const startGame = () => {
    setGameStarted(true);
    initializeGame();
  };

  const resetGame = () => {
    setGameStarted(false);
    initializeGame();
  };

  useEffect(() => {
    const totalPairs = (settings.gridSize * settings.gridSize) / 2;
    if (matchedPairs === totalPairs && gameStarted) {
      setGameCompleted(true);
      if (settings.soundEnabled) {
        console.log('🎵 Victory sound');
      }
    }
  }, [matchedPairs, settings.gridSize, gameStarted, settings.soundEnabled]);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  const gridCols = settings.gridSize === 4 ? 'grid-cols-4' : settings.gridSize === 6 ? 'grid-cols-6' : 'grid-cols-2';

  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <Card className="shadow-soft border-0 bg-card/80 backdrop-blur">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2 text-2xl">
            <Brain className="h-6 w-6 text-primary" />
            {t('neuroInclusiveMemoryGame')}
          </CardTitle>
          <p className="text-muted-foreground">{t('memoryGameDesc')}</p>
          
          {/* Accessibility Features Badge */}
          <div className="flex flex-wrap gap-2 justify-center mt-4">
            <Badge variant="outline" className="text-xs">
              {t('keyboardAccessible')}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {t('customizable')}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {t('reducedMotion')}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Game Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {!gameStarted ? (
                <Button onClick={startGame} className="bg-teal-800 text-white hover:bg-teal-900 shadow-soft">
                  <Play className="mr-2 h-4 w-4" />
                  {t('startGame')}
                </Button>
              ) : (
                <Button onClick={resetGame} variant="outline">
                  <RotateCcw className="mr-2 h-4 w-4" />
                  {t('resetGame')}
                </Button>
              )}
              
              <Button 
                variant="outline" 
                onClick={() => setShowSettings(!showSettings)}
              >
                <Settings className="mr-2 h-4 w-4" />
                {t('settings')}
              </Button>
            </div>
            
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-yellow-500" />
                <span>{t('moves')}: {moves}</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4 text-primary" />
                <span>{t('matches')}: {matchedPairs}</span>
              </div>
            </div>
          </div>

          {/* Settings Panel */}
          {showSettings && (
            <Card className="bg-muted/50 border-0">
              <CardHeader>
                <CardTitle className="text-lg">{t('gameSettings')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t('gridSize')}: {settings.gridSize}x{settings.gridSize}</label>
                    <Slider
                      value={[settings.gridSize]}
                      onValueChange={([value]) => setSettings(prev => ({ ...prev, gridSize: value }))}
                      min={2}
                      max={6}
                      step={2}
                      className="w-full"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium">{t('fontSize')}: {settings.fontSize}px</label>
                    <Slider
                      value={[settings.fontSize]}
                      onValueChange={([value]) => setSettings(prev => ({ ...prev, fontSize: value }))}
                      min={12}
                      max={24}
                      step={2}
                      className="w-full"
                    />
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={settings.soundEnabled}
                      onCheckedChange={(checked) => setSettings(prev => ({ ...prev, soundEnabled: checked }))}
                    />
                    <label className="text-sm font-medium flex items-center gap-1">
                      {settings.soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                      {t('soundEffects')}
                    </label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={settings.reducedMotion}
                      onCheckedChange={(checked) => setSettings(prev => ({ ...prev, reducedMotion: checked }))}
                    />
                    <label className="text-sm font-medium">{t('reducedMotion')}</label>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={settings.highContrast}
                      onCheckedChange={(checked) => setSettings(prev => ({ ...prev, highContrast: checked }))}
                    />
                    <label className="text-sm font-medium">{t('highContrast')}</label>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Game Grid */}
          <div 
            className={`grid ${gridCols} gap-3 max-w-2xl mx-auto`}
            style={{ fontSize: `${settings.fontSize}px` }}
          >
            {cards.map((card) => (
              <Button
                key={card.id}
                className={`
                  aspect-square h-20 p-0 text-2xl font-bold border-2 transition-all duration-300
                  ${card.isFlipped || card.isMatched
                    ? 'bg-card shadow-glow transform scale-105' 
                    : 'bg-muted hover:bg-muted/80 hover:scale-102'
                  }
                  ${card.isMatched ? 'opacity-75 cursor-default' : 'cursor-pointer'}
                  ${settings.highContrast ? 'border-foreground' : 'border-border'}
                  ${settings.reducedMotion ? '' : 'animate-fade-in'}
                  focus:ring-2 focus:ring-primary focus:ring-offset-2
                `}
                style={{
                  backgroundColor: (card.isFlipped || card.isMatched) ? card.color : undefined,
                  color: (card.isFlipped || card.isMatched) ? 'white' : undefined
                }}
                onClick={() => handleCardClick(card.id)}
                onKeyDown={(e) => handleKeyPress(e.nativeEvent, card.id)}
                disabled={card.isMatched || (!gameStarted && !gameCompleted)}
                aria-label={
                  card.isFlipped || card.isMatched 
                    ? `${t('card')} ${card.symbol}`
                    : `${t('hiddenCard')} ${card.id + 1}`
                }
                tabIndex={0}
              >
                {(card.isFlipped || card.isMatched) ? card.symbol : '?'}
              </Button>
            ))}
          </div>

          {/* Game Completion */}
          {gameCompleted && (
            <Card className="bg-gradient-primary text-primary-foreground shadow-glow">
              <CardContent className="text-center p-6">
                <Trophy className="h-12 w-12 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">{t('congratulations')}</h3>
                <p className="mb-4">{t('gameCompletedIn')} {moves} {t('moves')}!</p>
                <Button 
                  variant="secondary"
                  onClick={resetGame}
                  className="shadow-soft"
                >
                  {t('playAgain')}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Instructions */}
          <Card className="bg-muted/30 border-0">
            <CardContent className="p-4">
              <h4 className="font-semibold mb-2">{t('howToPlay')}:</h4>
              <ul className="text-sm space-y-1 text-muted-foreground">
                <li>• {t('instruction1')}</li>
                <li>• {t('instruction2')}</li>
                <li>• {t('instruction3')}</li>
                <li>• {t('instruction4')}</li>
              </ul>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};

export default NeuroInclusiveGame;