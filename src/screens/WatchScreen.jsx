import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Image, Pressable, StatusBar, ActivityIndicator, Platform, Modal } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { updateWatchHistory } from '../redux/slices/recentlyWatchedSlice';
import { COLORS, LAYOUT } from '../utils/constants';

export default function WatchScreen({ navigation }) {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.auth.theme);
  const activeColors = COLORS[theme];
  const insets = useSafeAreaInsets();

  // Redux Selectors
  const movie = useSelector((state) => state.movies.activeMovie);

  if (!movie) return null;

  // Player States
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(120); // start at 2 mins (120 seconds)
  const [loading, setLoading] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [selectedQuality, setSelectedQuality] = useState('1080p');
  const [selectedSubtitles, setSelectedSubtitles] = useState('English');
  
  // Modals
  const [showQualityModal, setShowQualityModal] = useState(false);
  const [showSubtitleModal, setShowSubtitleModal] = useState(false);

  const duration = movie.duration * 60; // movie duration in seconds
  const controlsTimeoutRef = useRef(null);

  // Subtitles Script Simulation
  const subtitlesScript = [
    { start: 0, end: 5, text: "[Thrilling Electronic Music playing]" },
    { start: 6, end: 12, text: "VEE: The corporate firewall is stronger than we expected." },
    { start: 13, end: 20, text: "JAX: We don't have time. Locate the consciousness link now!" },
    { start: 21, end: 30, text: "VEE: Almost there... overriding node clusters..." },
    { start: 31, end: 38, text: "[Alarms sounding in the distance]" },
    { start: 39, end: 45, text: "JAX: System breach! We need to pull back!" },
    { start: 46, end: 55, text: "VEE: Wait... look at these code clusters. It's human minds." },
    { start: 56, end: 65, text: "VEE: The corporate update is going to rewrite them all." },
    { start: 66, end: 75, text: "JAX: Then we stand and fight." },
    { start: 76, end: 150, text: "[Dramatic sound buildup]" },
    { start: 151, end: 165, text: "VEE: Uploading sequence. Three, two, one..." }
  ];

  // Timer loop for video playback
  useEffect(() => {
    let interval;
    if (isPlaying && !loading) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false);
            return duration;
          }
          const nextTime = prev + 1;
          
          // Periodically save progress to continue watching store
          if (nextTime % 5 === 0) {
            dispatch(
              updateWatchHistory({
                movie,
                progress: nextTime / duration,
                timestamp: formatTime(nextTime),
              })
            );
          }
          return nextTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, loading]);

  // Controls auto-hide timeout
  useEffect(() => {
    resetControlsTimeout();
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, [isPlaying, showControls]);

  const resetControlsTimeout = () => {
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    if (isPlaying && showControls) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 5000);
    }
  };

  const handleScreenPress = () => {
    setShowControls(!showControls);
  };

  const handlePlayPause = () => {
    resetControlsTimeout();
    setIsPlaying(!isPlaying);
  };

  const handleRewind = () => {
    resetControlsTimeout();
    setLoading(true);
    setTimeout(() => {
      setCurrentTime((prev) => Math.max(0, prev - 10));
      setLoading(false);
    }, 400);
  };

  const handleForward = () => {
    resetControlsTimeout();
    setLoading(true);
    setTimeout(() => {
      setCurrentTime((prev) => Math.min(duration, prev + 10));
      setLoading(false);
    }, 400);
  };

  const formatTime = (secs) => {
    const hours = Math.floor(secs / 3600);
    const minutes = Math.floor((secs % 3600) / 60);
    const seconds = secs % 60;
    return `${hours > 0 ? `${hours}:` : ''}${minutes < 10 && hours > 0 ? `0${minutes}` : minutes}:${seconds < 10 ? `0${seconds}` : seconds}`;
  };

  const getActiveSubtitle = () => {
    if (selectedSubtitles === 'Off') return '';
    const match = subtitlesScript.find(
      (sub) => currentTime >= sub.start && currentTime <= sub.end
    );
    return match ? match.text : '';
  };

  const progressPercent = (currentTime / duration) * 100;
  const currentSubtitleText = getActiveSubtitle();

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      
      {/* Immersive Video Screen Backdrop */}
      <Pressable onPress={handleScreenPress} style={StyleSheet.absoluteFillObject}>
        <Image source={{ uri: movie.banner }} style={styles.videoCanvas} resizeMode="cover" />
        <View style={styles.scrimOverlay} />
      </Pressable>

      {/* Subtitles Overlay */}
      {currentSubtitleText ? (
        <View style={styles.subtitleWrapper}>
          <Text style={styles.subtitleText}>{currentSubtitleText}</Text>
        </View>
      ) : null}

      {/* Loader buffer indicator */}
      {loading && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#8B5CF6" />
        </View>
      )}

      {/* Control Overlays */}
      {showControls && (
        <Pressable onPress={resetControlsTimeout} style={StyleSheet.absoluteFillObject}>
          
          {/* Top Bar Controls */}
          <View style={[styles.topBar, { paddingLeft: insets.left > 0 ? insets.left + 10 : 20, paddingRight: insets.right > 0 ? insets.right + 10 : 20, paddingTop: insets.top > 0 ? insets.top : 10 }]}>
            <Pressable onPress={() => navigation.goBack()} style={styles.topBarBtn}>
              <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
            </Pressable>
            <Text style={styles.movieTitle}>{movie.title}</Text>
            
            <View style={styles.topRightControls}>
              <Pressable onPress={() => setShowSubtitleModal(true)} style={styles.topBarBtn}>
                <MaterialCommunityIcons name="subtitles" size={22} color="#FFFFFF" />
              </Pressable>
              <Pressable onPress={() => setShowQualityModal(true)} style={styles.topBarBtn}>
                <Ionicons name="settings-outline" size={22} color="#FFFFFF" />
              </Pressable>
            </View>
          </View>

          {/* Centered Controls */}
          <View style={styles.centerControls}>
            <Pressable onPress={handleRewind} style={styles.centerBtn}>
              <MaterialCommunityIcons name="rewind-10" size={32} color="#FFFFFF" />
            </Pressable>

            <Pressable onPress={handlePlayPause} style={[styles.centerPlayBtn, { backgroundColor: '#8B5CF6' }]}>
              <Ionicons name={isPlaying ? 'pause' : 'play'} size={28} color="#FFFFFF" />
            </Pressable>

            <Pressable onPress={handleForward} style={styles.centerBtn}>
              <MaterialCommunityIcons name="fast-forward-10" size={32} color="#FFFFFF" />
            </Pressable>
          </View>

          {/* Bottom Bar Controls (Timeline, Progress) */}
          <View style={[styles.bottomBar, { paddingLeft: insets.left > 0 ? insets.left + 10 : 20, paddingRight: insets.right > 0 ? insets.right + 10 : 20, paddingBottom: insets.bottom > 0 ? insets.bottom + 10 : 15 }]}>
            <View style={styles.progressContainer}>
              <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
              
              {/* Timeline Progress Bar */}
              <View style={styles.sliderBacking}>
                <View style={[styles.sliderFill, { width: `${progressPercent}%`, backgroundColor: '#8B5CF6' }]} />
                <View style={[styles.sliderKnob, { left: `${progressPercent}%`, backgroundColor: '#FFFFFF' }]} />
              </View>

              <Text style={styles.timeText}>{formatTime(duration)}</Text>
            </View>
          </View>

        </Pressable>
      )}

      {/* Quality Modal */}
      <Modal transparent visible={showQualityModal} animationType="fade" onRequestClose={() => setShowQualityModal(false)}>
        <Pressable onPress={() => setShowQualityModal(false)} style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Stream Quality</Text>
            {['1080p', '720p', '480p', 'Auto'].map((quality) => (
              <Pressable
                key={quality}
                style={styles.modalOption}
                onPress={() => {
                  setSelectedQuality(quality);
                  setShowQualityModal(false);
                  setLoading(true);
                  setTimeout(() => setLoading(false), 600);
                }}
              >
                <Text style={[styles.modalOptionText, selectedQuality === quality && { color: '#8B5CF6', fontWeight: 'bold' }]}>
                  {quality}
                </Text>
                {selectedQuality === quality && <Ionicons name="checkmark" size={18} color="#8B5CF6" />}
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>

      {/* Subtitles Modal */}
      <Modal transparent visible={showSubtitleModal} animationType="fade" onRequestClose={() => setShowSubtitleModal(false)}>
        <Pressable onPress={() => setShowSubtitleModal(false)} style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Subtitles & Audio</Text>
            {['English', 'Spanish', 'Off'].map((sub) => (
              <Pressable
                key={sub}
                style={styles.modalOption}
                onPress={() => {
                  setSelectedSubtitles(sub);
                  setShowSubtitleModal(false);
                }}
              >
                <Text style={[styles.modalOptionText, selectedSubtitles === sub && { color: '#8B5CF6', fontWeight: 'bold' }]}>
                  {sub}
                </Text>
                {selectedSubtitles === sub && <Ionicons name="checkmark" size={18} color="#8B5CF6" />}
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoCanvas: {
    width: '100%',
    height: '100%',
  },
  scrimOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
  },
  loaderContainer: {
    position: 'absolute',
    alignSelf: 'center',
  },
  subtitleWrapper: {
    position: 'absolute',
    bottom: 60,
    backgroundColor: 'rgba(0,0,0,0.7)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: 'center',
    maxWidth: '80%',
    zIndex: 5,
  },
  subtitleText: {
    color: '#FFFF55', // classic yellow subtitles
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 10,
  },
  topBarBtn: {
    padding: 8,
  },
  movieTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    marginLeft: 16,
  },
  topRightControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  centerControls: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    top: '50%',
    marginTop: -30,
    zIndex: 10,
  },
  centerBtn: {
    padding: 16,
    marginHorizontal: 24,
  },
  centerPlayBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#8B5CF6',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 60,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeText: {
    color: '#E5E7EB',
    fontSize: 12,
    fontWeight: 'bold',
    width: 60,
    textAlign: 'center',
  },
  sliderBacking: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    position: 'relative',
    marginHorizontal: 12,
  },
  sliderFill: {
    height: '100%',
    borderRadius: 2,
  },
  sliderKnob: {
    width: 12,
    height: 12,
    borderRadius: 6,
    position: 'absolute',
    top: -4,
    marginLeft: -6,
  },
  // Modal Styles
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: 280,
    backgroundColor: '#1E1B2C',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  modalOption: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  modalOptionText: {
    color: '#E5E7EB',
    fontSize: 14,
  },
});
