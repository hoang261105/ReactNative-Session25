import React, { useRef } from 'react';
import {
  View,
  Button,
  StyleSheet,
  Animated,
} from 'react-native';

const ProgressBar = () => {
  // 1. Tạo Animated.Value, khởi tạo là 0
  const progressAnim = useRef(new Animated.Value(0)).current;

  // 2. Hàm xử lý khi nhấn nút
  const startProgress = () => {
    progressAnim.setValue(0);

    // 3. Dùng Animated.timing để thay đổi giá trị
    Animated.timing(progressAnim, {
      toValue: 100, 
      duration: 3000, 

      useNativeDriver: false,
    }).start(); 
  };

  // 4. Dùng interpolate để ánh xạ giá trị sang 'width'
  const widthInterpolated = progressAnim.interpolate({
    inputRange: [0, 100], 
    outputRange: ['0%', '100%'], 
    
    extrapolate: 'clamp', 
  });

  // 5. Tạo style động cho thanh progress
  const animatedStyle = {
    width: widthInterpolated, 
  };

  return (
    <View style={styles.container}>
      <View style={styles.progressContainer}>
        <Animated.View style={[styles.progressBar, animatedStyle]} />
      </View>

      <View style={styles.buttonContainer}>
        <Button title="Start Progress" onPress={startProgress} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 20,
  },
  progressContainer: {
    width: '90%', 
    height: 20,
    backgroundColor: '#ccc', 
    borderRadius: 10,
    overflow: 'hidden', 
  },
  progressBar: {
    height: '100%', 
    backgroundColor: 'green', 
  },
  buttonContainer: {
    marginTop: 30,
  },
});

export default ProgressBar;