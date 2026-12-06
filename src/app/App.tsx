import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './navigation/AppNavigator';
import { AuthProvider } from '../features/auth/context/AuthContext';
import Drawer from '../shared/components/Drawer/Drawer';
import { SocketProvider } from '../features/auth/context/SocketContext';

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
      <SocketProvider>
        <Drawer>
          <AppNavigator />
        </Drawer>
      </SocketProvider>
    </AuthProvider>
  );
}

export default App;
