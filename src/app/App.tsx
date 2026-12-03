import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './navigation/AppNavigator';
import { AuthProvider } from '../features/auth/context/AuthContext';
import Drawer from '../shared/components/Drawer/Drawer';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  return (
    <AuthProvider>
      <Drawer>
        <AppNavigator />
      </Drawer>
    </AuthProvider>
  );
}

export default App;
