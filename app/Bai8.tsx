import React, { useRef } from 'react';
import {
  View,
  Button,
  StyleSheet,
  Animated,
  Text,
} from 'react-native';

const ToastNotification = () => {
  const toastAnim = useRef(new Animated.Value(-100)).current;

  const showToast = () => {
    toastAnim.stopAnimation();
    toastAnim.setValue(-100);

    Animated.sequence([
      Animated.spring(toastAnim, {
        toValue: 0, 
        tension: 60, 
        friction: 8, 
        useNativeDriver: true,
      }),

      Animated.delay(2000), 

      Animated.timing(toastAnim, {
        toValue: -100, 
        duration: 300, 
        useNativeDriver: true,
      }),
    ]).start(); 
  };

  const animatedStyle = {
    transform: [
      {
        translateY: toastAnim,
      },
    ],
  };

  return (
    <View style={styles.container}>
      <View style={styles.buttonContainer}>
        <Button title="Show Toast" onPress={showToast} />
      </View>

      <Animated.View style={[styles.toastContainer, animatedStyle]}>
        <Text style={styles.toastText}>Thông báo thành công!</Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  buttonContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toastContainer: {
    // 6. Định vị tuyệt đối ở trên cùng
    position: 'absolute',
    top: 0, // Nằm ở cạnh trên của SafeAreaView
    width: '90%',
    alignSelf: 'center',
    backgroundColor: '#28a745', // Màu xanh lá
    padding: 15,
    borderRadius: 10,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  toastText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

export default ToastNotification;