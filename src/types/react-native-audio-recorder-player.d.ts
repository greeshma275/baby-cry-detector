declare module 'react-native-audio-recorder-player' {
  type AudioSourceAndroidType =
    | 'MIC'
    | 'CAMCORDER'
    | 'VOICE_RECOGNITION'
    | 'VOICE_COMMUNICATION'
    | 'UNPROCESSED'
    | 'VOICE_PERFORMANCE';

  type AudioEncoderAndroidType =
    | 'AAC'
    | 'AAC_ELD'
    | 'AMR_NB'
    | 'AMR_WB'
    | 'HE_AAC'
    | 'VORBIS';

  type AudioSet = {
    AudioEncoderAndroid?: AudioEncoderAndroidType;
    AudioSourceAndroid?: AudioSourceAndroidType;
    AVEncoderAudioQualityKeyIOS?: number;
    AVNumberOfChannelsKeyIOS?: number;
    AVFormatIDKeyIOS?: string;
  };

  type RecordBackType = {
    isRecording: boolean;
    currentPosition: string;
    currentMetering: number;
  };

  type PlayBackType = {
    isMuted: boolean;
    currentPosition: string;
    duration: string;
  };

  class AudioRecorderPlayer {
    constructor();
    setSubscriptionDuration(sec: number): void;
    startRecorder(path?: string, audioSets?: AudioSet): Promise<string>;
    stopRecorder(): Promise<string>;
    startPlayer(path: string): Promise<string>;
    stopPlayer(): void;
    pausePlayer(): void;
    resumePlayer(): void;
    seekToPlayer(time: number): void;
    setVolume(volume: number): void;
    addRecordBackListener(callback: (e: RecordBackType) => void): void;
    addPlayBackListener(callback: (e: PlayBackType) => void): void;
    removeRecordBackListener(): void;
    removePlayBackListener(): void;
  }

  export default AudioRecorderPlayer;
}
