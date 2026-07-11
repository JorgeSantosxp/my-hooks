import {useState, useEffect} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';


export default function App() {

  const [quantity, setQuantity] = useState<number>(1);
  const [price, setPrice] = useState<number>(10.90);
  const basePrice = 10.90;


    useEffect(() => {
    console.log('Alguma coisa foi alterada');
  }, [quantity, price]);


  const removerNumber = () => {
    setQuantity((prevQuantity) => {
      const newQuantity = prevQuantity - 1;
      setPrice(basePrice * newQuantity )
      console.log(newQuantity);
      return newQuantity;
    });
  };

  const addNumber = () => {
    setQuantity((prevQuantity) => {
      const newQuantity = prevQuantity + 1;
      setPrice(basePrice * newQuantity )      
      console.log(newQuantity);
      return newQuantity;
    });
};

  return (
    <View style={styles.container}>
      <View style={styles.buttonRow}>
        <Button title = '-' onPress={removerNumber}/>
        <Text style={styles.textLabel}>{quantity}</Text>

        <Button title = '+' onPress={addNumber}/>           
      </View>
        <Text>{price}</Text>   
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  textLabel: {
    fontSize: 20,
    color: 'blue',
  },

  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    margin: 30,

  }
});
