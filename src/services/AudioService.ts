import AudioRecorderPlayer from 'react-native-audio-recorder-player';
import { PermissionsAndroid, Platform } from 'react-native';

class AudioService {
  private audioRecorderPlayer: AudioRecorderPlayer;
  private audioPath: string | null = null;

  constructor() {
    this.audioRecorderPlayer = new AudioRecorderPlayer();
    this.audioRecorderPlayer.setSubscriptionDuration(0.1);
  }

  async requestPermissions(): Promise<boolean> {
    if (Platform.OS === 'android') {
      try {
        const grants = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        ]);

        return (
          grants['android.permission.RECORD_AUDIO'] === PermissionsAndroid.RESULTS.GRANTED &&
          grants['android.permission.READ_EXTERNAL_STORAGE'] === PermissionsAndroid.RESULTS.GRANTED &&
          grants['android.permission.WRITE_EXTERNAL_STORAGE'] === PermissionsAndroid.RESULTS.GRANTED
        );
      } catch (err) {
        console.warn('Error requesting permissions:', err);
        return false;
      }
    }
    return true; // For iOS, permissions are handled differently
  }

  async startRecording(): Promise<string> {
    try {
      const audioSet = {
        AudioEncoderAndroid: 'AAC',
        AudioSourceAndroid: 'MIC',
        AVEncoderAudioQualityKeyIOS: 'high',
        AVNumberOfChannelsKeyIOS: 2,
        AVFormatIDKeyIOS: 'aac',
      };

      const result = await this.audioRecorderPlayer.startRecorder(
        undefined,
        audioSet,
      );
      
      this.audioPath = result;
      return result;
    } catch (error) {
      console.error('Error starting recording:', error);
      throw error;
    }
  }

  async stopRecording(): Promise<string> {
    try {
      const result = await this.audioRecorderPlayer.stopRecorder();
      this.audioRecorderPlayer.removeRecordBackListener();
      return this.audioPath || result;
    } catch (error) {
      console.error('Error stopping recording:', error);
      throw error;
    }
  }

  async playRecording() {
    try {
      if (this.audioPath) {
        await this.audioRecorderPlayer.startPlayer(this.audioPath);
      }
    } catch (error) {
      console.error('Error playing recording:', error);
      throw error;
    }
  }

  async stopPlaying() {
    try {
      await this.audioRecorderPlayer.stopPlayer();
      this.audioRecorderPlayer.removePlayBackListener();
    } catch (error) {
      console.error('Error stopping playback:', error);
      throw error;
    }
  }
}

export const audioService = new AudioService();
