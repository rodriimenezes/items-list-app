import { useState, useEffect } from 'react';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { FlatList, TouchableOpacity, StyleSheet } from 'react-native';

import CardItem from '../components/CardItem';

const URL = 'https://fakestoreapi.com/products/';

export default function ListScreen({ navigation }) {
  const [list, setList] = useState([]);

  useEffect(() => {
    async function fetchItemsData() {
      try {
        const response = await fetch(URL);

        if (!response.ok) {
          throw new Error(`Error status: ${response.status}`);
        }

        const data = await response.json();
        setList(data);
      } catch (error) {
        console.error('Error:', error);
      }
    }

    fetchItemsData();
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <FlatList
          data={list}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity onPress={() => navigation.navigate("Details", {item: item})}>
              <CardItem
                title={item.title}
                price={item.price}
                image={item.image}
              />
            </TouchableOpacity>
          )}
          contentContainerStyle={{ padding: 20, flexGrow: 1, gap: 32 }}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 0,
  },
});
