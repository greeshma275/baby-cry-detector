import * as React from 'react';
import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Alert, Platform } from 'react-native';
import { Button, Card, Title, Paragraph } from 'react-native-paper';
import { audioService } from '../services/AudioService';

const DetectCryScreen = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<{type: string; confidence: number} | null>(null);

  useEffect(() => {
    // Request permissions when component mounts
    const requestPermissions = async () => {
      const hasPermission = await audioService.requestPermissions();
      if (!hasPermission) {
        Alert.alert(
          'Permissions required',
          'Please grant microphone and storage permissions to use this feature.',
          [{ text: 'OK' }]
        );
      }
    };

    requestPermissions();
    
    return () => {
      // Cleanup on unmount
      audioService.stopRecording().catch(console.error);
      audioService.stopPlaying().catch(console.error);
    };
  }, []);

  const startRecording = async () => {
    try {
      setIsRecording(true);
      await audioService.startRecording();
      // Auto-stop after 10 seconds
      setTimeout(() => {
        if (isRecording) {
          stopRecording();
        }
      }, 10000);
    } catch (error) {
      console.error('Recording failed', error);
      Alert.alert('Error', 'Failed to start recording. Please check app permissions.');
      setIsRecording(false);
    }
  };

  const stopRecording = async () => {
    try {
      setIsRecording(false);
      setIsProcessing(true);
      
      // Stop the actual recording
      await audioService.stopRecording();
      
      // Here you would typically send the audio to your ML model
      // For now, we'll simulate model processing
      setTimeout(() => {
        // Mock result - replace with actual model prediction
        const mockResults = [
          { type: 'Hungry', confidence: 0.85 },
          { type: 'Tired', confidence: 0.75 },
          { type: 'Discomfort', confidence: 0.65 },
          { type: 'Needs Burping', confidence: 0.55 },
          { type: 'In Pain', confidence: 0.45 },
        ];
        
        // Get a random result for demo purposes
        const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)];
        setResult(randomResult);
        setIsProcessing(false);
      }, 2000);
    } catch (error) {
      console.error('Error stopping recording:', error);
      Alert.alert('Error', 'Failed to stop recording');
      setIsProcessing(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Detect Baby's Need</Text>
      
      <Card style={styles.card}>
        <Card.Content>
          <Title>Record Baby's Cry</Title>
          <Paragraph>
            Hold the phone near your baby and record for 3-5 seconds when they cry.
          </Paragraph>
          
          <View style={styles.buttonContainer}>
            {isProcessing ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#6200ee" />
                <Text style={styles.loadingText}>Analyzing cry...</Text>
              </View>
            ) : result ? (
              <View style={styles.resultContainer}>
                <Text style={styles.resultTitle}>Analysis Result:</Text>
                <Text style={styles.resultType}>{result.type}</Text>
                <Text style={styles.confidence}>
                  Confidence: {(result.confidence * 100).toFixed(1)}%
                </Text>
                <Button 
                  mode="contained" 
                  onPress={() => setResult(null)}
                  style={styles.newRecordingButton}
                >
                  New Recording
                </Button>
              </View>
            ) : (
              <Button
                mode="contained"
                onPress={isRecording ? stopRecording : startRecording}
                style={styles.recordButton}
                labelStyle={styles.recordButtonText}
                icon={isRecording ? 'stop' : 'microphone'}
              >
                {isRecording ? 'Stop Recording' : 'Start Recording'}
              </Button>
            )}
          </View>
        </Card.Content>
      </Card>
      
      <Text style={styles.note}>
        Note: This is a prototype. Real implementation will include actual audio processing.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  card: {
    marginBottom: 20,
    borderRadius: 12,
    elevation: 4,
  },
  buttonContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  recordButton: {
    marginTop: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    backgroundColor: '#6200ee',
  },
  recordButtonText: {
    fontSize: 16,
    color: 'white',
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 10,
    color: '#666',
  },
  resultContainer: {
    alignItems: 'center',
    padding: 20,
  },
  resultTitle: {
    fontSize: 18,
    marginBottom: 10,
    color: '#333',
  },
  resultType: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6200ee',
    marginBottom: 5,
  },
  confidence: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  newRecordingButton: {
    marginTop: 10,
    backgroundColor: '#6200ee',
  },
  note: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
    marginTop: 20,
  },
});

export default DetectCryScreen;
