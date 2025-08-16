import { useState, useEffect } from "react";
import { PallarsBottomNavigation } from "./components/PallarsBottomNavigation";
import { SplashScreen } from "./components/screens/SplashScreen";
import { PallarsHomeScreen } from "./components/screens/PallarsHomeScreen";
import { PallarsLegendsScreen } from "./components/screens/PallarsLegendsScreen";
import { LegendDetailScreen } from "./components/screens/LegendDetailScreen";
import { PallarsMapScreen } from "./components/screens/PallarsMapScreen";
import { ProfileScreen } from "./components/screens/ProfileScreen";
import { ErrorScreen } from "./components/screens/ErrorScreen";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState("splash");
  const [screenData, setScreenData] = useState<any>(null);
  const [showSplash, setShowSplash] = useState(true);
  const [errorState, setErrorState] = useState<string | null>(
    null,
  );

  // Simular comprovacions inicials
  useEffect(() => {
    const checkConnectivity = () => {
      // Simular comprovació de connexió
      if (!navigator.onLine) {
        setErrorState("no-connection");
        return false;
      }
      return true;
    };

    const checkGPS = () => {
      // Simular comprovació de GPS
      if (!navigator.geolocation) {
        setErrorState("gps-denied");
        return false;
      }
      return true;
    };

    // Executar comprovacions després del splash
    if (!showSplash) {
      const hasConnection = checkConnectivity();
      const hasGPS = checkGPS();

      if (!hasConnection || !hasGPS) {
        setCurrentScreen("error");
      }
    }
  }, [showSplash]);

  const handleSplashComplete = () => {
    setShowSplash(false);
    setCurrentScreen("home");
  };

  const handleNavigate = (screen: string, data?: any) => {
    setCurrentScreen(screen);
    setScreenData(data);
    setErrorState(null);
  };

  const handleScreenChange = (screen: string) => {
    setCurrentScreen(screen);
    setScreenData(null);
    setErrorState(null);
  };

  const handleRetryError = () => {
    setErrorState(null);
    setCurrentScreen("home");
  };

  const renderScreen = () => {
    if (showSplash) {
      return <SplashScreen onComplete={handleSplashComplete} />;
    }

    if (errorState) {
      return (
        <ErrorScreen
          type={errorState as any}
          onRetry={handleRetryError}
          onNavigate={handleNavigate}
        />
      );
    }

    switch (currentScreen) {
      case "home":
        return (
          <PallarsHomeScreen onNavigate={handleNavigate} />
        );
      case "legends":
        return (
          <PallarsLegendsScreen onNavigate={handleNavigate} />
        );
      case "map":
        return (
          <PallarsMapScreen
            onNavigate={handleNavigate}
            focusLegend={screenData?.focusLegend}
          />
        );
      case "profile":
        return <ProfileScreen onNavigate={handleNavigate} />;
      case "legend-detail":
        return (
          <LegendDetailScreen
            legend={screenData}
            onNavigate={handleNavigate}
          />
        );
      case "error":
        return (
          <ErrorScreen
            type="general"
            onRetry={handleRetryError}
            onNavigate={handleNavigate}
          />
        );
      default:
        return (
          <PallarsHomeScreen onNavigate={handleNavigate} />
        );
    }
  };

  return (
    <div className="mobile-app bg-pallars-cream">
      {renderScreen()}
      {!showSplash &&
        !errorState &&
        currentScreen !== "error" && (
          <PallarsBottomNavigation
            currentScreen={currentScreen}
            onScreenChange={handleScreenChange}
          />
        )}
    </div>
  );
}