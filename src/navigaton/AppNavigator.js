import { createStackNavigator } from '@react-navigation/stack';
import DetailScreen from '../screens/DetailScreen';
import ListScreen from '../screens/ListScreen';

export default function AppNavigator() {
  const Stack = createStackNavigator();

  return (
    <Stack.Navigator initialRouteName="ItemsList">
      <Stack.Screen
        name="ItemsList"
        component={ListScreen}
        options={{ title: 'Items List' }}
      />
      <Stack.Screen
        name="Details"
        component={DetailScreen}
        options={{ title: 'Details' }}
      />
    </Stack.Navigator>
  );
}
