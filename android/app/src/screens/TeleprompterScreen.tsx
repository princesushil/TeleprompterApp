// ...imports stay the same
import React, { useRef, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Alert,
} from 'react-native';
import { Colors } from '../constants/color';
import {
  Camera,
  useCameraDevice,
  useCameraDevices,
  useCameraPermission,
  useMicrophonePermission,
} from 'react-native-vision-camera';

const { height } = Dimensions.get('window');

export default function TeleprompterScreen({ route }: any) {
  const { script } = route.params;

  const scrollRef = useRef<ScrollView>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const cameraRef = useRef<Camera>(null);

  const device = useCameraDevice('front');
  const { hasPermission, requestPermission } = useCameraPermission();
  const {
    hasPermission: hasMicPermission,
    requestPermission: requestMicPermission,
  } = useMicrophonePermission();

  const [isPlaying, setIsPlaying] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [speed, setSpeed] = useState(1.2);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isRecording, setIsRecording] = useState(false);

  // Request permissions (Vision Camera way)
  useEffect(() => {
    (async () => {
      if (!hasPermission) await requestPermission();
      if (!hasMicPermission) await requestMicPermission();
    })();
  }, []);

  // Teleprompter scrolling logic (UNCHANGED)
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setScrollPosition(prev => {
          const next = prev + speed;
          scrollRef.current?.scrollTo({ y: next, animated: false });
          return next;
        });
      }, 20);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, speed]);

  const togglePlay = () => setIsPlaying(prev => !prev);

  const startRecording = async () => {
    if (!hasPermission || !hasMicPermission) {
      Alert.alert(
        'Permissions required',
        'Please allow camera and microphone permissions.'
      );
      return;
    }

    if (!cameraRef.current || isRecording) return;

    try {
      setIsRecording(true);

      await cameraRef.current.startRecording({
        onRecordingFinished: video => {
          console.log('Video saved to:', video.path);
          setIsRecording(false);
        },
        onRecordingError: error => {
          console.log('Recording error:', error);
          setIsRecording(false);
        },
      });
    } catch (error) {
      console.log('Start recording error:', error);
      setIsRecording(false);
    }
  };

  const stopRecording = async () => {
    if (cameraRef.current && isRecording) {
      await cameraRef.current.stopRecording();
      setIsRecording(false);
    }
  };

  if (!device) return null;

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      <Camera
        ref={cameraRef}
        style={styles.camera}
        device={device}
        isActive={true}
        video={true}
        audio={true}
      />

      <TouchableOpacity
        activeOpacity={1}
        style={styles.overlay}
        onPress={() => setShowControls(prev => !prev)}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={{ paddingVertical: height / 3 }}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.scriptText}>{script.content}</Text>
        </ScrollView>
      </TouchableOpacity>

      {showControls && (
        <View style={styles.controls}>
          <TouchableOpacity style={styles.controlButton} onPress={togglePlay}>
            <Text style={styles.controlText}>
              {isPlaying ? 'Pause' : 'Play'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => setSpeed(prev => prev + 0.5)}
          >
            <Text style={styles.controlText}>Speed +</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => setSpeed(prev => Math.max(0.5, prev - 0.5))}
          >
            <Text style={styles.controlText}>Speed -</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.controlButton,
              { backgroundColor: isRecording ? 'red' : Colors.card },
            ]}
            onPress={isRecording ? stopRecording : startRecording}
          >
            <Text style={styles.controlText}>
              {isRecording ? 'Stop' : 'Record'}
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  camera: { ...StyleSheet.absoluteFillObject },
  overlay: { ...StyleSheet.absoluteFillObject },
  scriptText: {
    color: Colors.textPrimary,
    fontSize: 30,
    lineHeight: 44,
    textAlign: 'center',
    paddingHorizontal: 20,
    fontWeight: '600',
  },
  controls: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  controlButton: {
    backgroundColor: Colors.card,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 25,
  },
  controlText: {
    color: Colors.textPrimary,
    fontSize: 14,
    fontWeight: '600',
  },
});