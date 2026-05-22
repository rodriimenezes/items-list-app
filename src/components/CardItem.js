import { View, Image, Text, StyleSheet } from 'react-native';

export default function CardItem({ title, image, price }) {
  return (
    <View style={styles.container}>
      <Image source={{ uri: image }} alt={title} style={styles.image} />
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.price}>U${price.toFixed(2)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 400,
    backgroundColor: 'white',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 3,
    shadowColor: 'black',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 6,
  },
  image: { 
    height: '75%',
    width: '50%',
    resizeMode: 'contain' 
  },
  texts: {
    fontFamily: 'sans-serif',
    width: '100%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  title: {
    fontSize: 16,
    fontWeight: 700,
    textAlign: 'left',
    width: '60%',
  },
  price: {
    color: 'green',
  },
});
