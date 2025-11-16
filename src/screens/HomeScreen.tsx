import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Button } from 'react-native-paper';

const HomeScreen = ({ navigation }: { navigation: any }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Baby Cry Detector</Text>
      
      <View style={styles.buttonContainer}>
        <Button 
          mode="contained" 
          onPress={() => navigation.navigate('DetectCry')}
          style={styles.button}
          labelStyle={styles.buttonText}
        >
          Detect Cry
        </Button>
        
        <Button 
          mode="outlined" 
          onPress={() => navigation.navigate('About')}
          style={[styles.button, styles.aboutButton]}
          labelStyle={styles.aboutButtonText}
        >
          About
        </Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
    color: '#333',
  },
  buttonContainer: {
    width: '100%',
    maxWidth: 300,
  },
  button: {
    marginVertical: 10,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#6200ee',
  },
  aboutButton: {
    backgroundColor: 'transparent',
    borderColor: '#6200ee',
  },
  buttonText: {
    fontSize: 16,
    color: 'white',
  },
  aboutButtonText: {
    color: '#6200ee',
  },
});

export default HomeScreen;
