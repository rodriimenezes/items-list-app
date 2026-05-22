import {
  Text,
  Image,
  StyleSheet,
  View,
  ScrollView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

export default function DetailScreen({ route }) {
  const { item } = route.params;

  return (
    <SafeAreaProvider>
      <SafeAreaView
        style={styles.container}
        edges={['left', 'right', 'bottom']}>
        <StatusBar barStyle="dark-content" />
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scrollContainer}>
          <Image
            source={{ uri: item.image }}
            alt={item.title}
            style={styles.image}
          />
          <View style={styles.contentContainer}>
            <View style={styles.textContainer}>
              <Text style={styles.title}>{item.title}</Text>
              <View>
                <Text>Catergory: {item.category}</Text>
                <Text style={styles.description}>{item.description}</Text>
              </View>
            </View>
            <View style={styles.priceAndRatingContainer}>
              <View style={styles.ratingContainer}>
                <Text>User Ratings: {item.rating.rate}/5</Text>
                <View style={styles.blackStarsContainer}>
                  {[1, 2, 3, 4, 5].map((index) => {
                      return (
                        <Image
                          source={require('../../assets/star-black.png')}
                          style={styles.starImage}
                          key={index}
                        />
                      );
                    })}
                  <View
                    style={{
                      width: `${Number(item.rating.rate) * 20}%`,
                      display: 'flex',
                      position: 'absolute',
                      flexDirection: 'row',
                      overflow: 'hidden',
                    }}>
                    {[1, 2, 3, 4, 5].map((index) => {
                      return (
                        <Image
                          source={require('../../assets/star-yellow.png')}
                          style={styles.starImage}
                          key={index}
                        />
                      );
                    })}
                  </View>
                </View>
              </View>
              <Text style={styles.price}>U${item.price.toFixed(2)}</Text>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  scrollContainer: {
    flexGrow: 1,
  },
  contentContainer: {
    width: width,
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 64,
  },
  textContainer: {
    display: 'flex',
    justifyContent: 'flex-start',
    gap: 16,
  },
  blackStarsContainer: {
    display: 'flex',
    position: 'relative',
    flexDirection: 'row',
  },
  priceAndRatingContainer: {
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  image: {
    backgroundColor: 'white',
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    width: width,
    height: height * 0.4,
    resizeMode: 'contain',
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 6,
  },
  starImage: {
    height: 32,
    width: 32,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 24,
    fontWeight: 900,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    fontWeight: 200,
    textAlign: 'left',
  },
  price: {
    fontSize: 24,
    fontWeight: 600,
    color: 'green',
  },
});
