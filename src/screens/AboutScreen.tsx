import React from 'react';
import { View, Text, StyleSheet, ScrollView, Linking } from 'react-native';
import { Button } from 'react-native-paper';

const AboutScreen = () => {
  const openPrivacyPolicy = () => {
    // Replace with your actual privacy policy URL
    Linking.openURL('https://example.com/privacy-policy');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>About Baby Cry Detector</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>How It Works</Text>
        <Text style={styles.text}>
          Baby Cry Detector uses advanced audio analysis to help identify potential reasons for your baby's crying.
          The app records your baby's cry and analyzes its patterns to suggest possible needs.
        </Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Important Notice</Text>
        <Text style={styles.disclaimer}>
          ⚠️ This app is NOT a medical device. It provides informational assistance only.
          Always consult a pediatrician for medical concerns about your baby's health and well-being.
        </Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy</Text>
        <Text style={styles.text}>
          Your baby's audio recordings are processed locally on your device and are not stored or sent to any servers.
        </Text>
        <Button 
          mode="text" 
          onPress={openPrivacyPolicy}
          style={styles.privacyButton}
          labelStyle={styles.privacyButtonText}
        >
          View Privacy Policy
        </Button>
      </View>
      
      <View style={styles.footer}>
        <Text style={styles.version}>Version 1.0.0</Text>
        <Text style={styles.copyright}>© 2023 Baby Cry Detector</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#6200ee',
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
    color: '#444',
    marginBottom: 12,
  },
  disclaimer: {
    fontSize: 15,
    lineHeight: 22,
    color: '#d32f2f',
    backgroundColor: '#ffebee',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  privacyButton: {
    marginTop: 8,
    alignSelf: 'flex-start',
  },
  privacyButtonText: {
    color: '#6200ee',
  },
  footer: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    alignItems: 'center',
  },
  version: {
    fontSize: 14,
    color: '#777',
    marginBottom: 4,
  },
  copyright: {
    fontSize: 14,
    color: '#999',
  },
});

export default AboutScreen;
