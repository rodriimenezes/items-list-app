import AppNavigator from './src/navigaton/AppNavigator'
import { NavigationContainer } from '@react-navigation/native' 

export default function App() {
  return (
    <NavigationContainer>
      <AppNavigator />
    </NavigationContainer>
  );
}
