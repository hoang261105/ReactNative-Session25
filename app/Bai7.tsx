import React, { useRef } from 'react';
import {
  View,
  StyleSheet,
  Pressable,
  Animated,
  Text,
  SafeAreaView,
} from 'react-native';

const SpringButton = () => {
  // 1. Tạo Animated.Value, khởi tạo scale là 1
  const scaleValue = useRef(new Animated.Value(1)).current;

  // 2. Định nghĩa hàm xử lý khi "nhấn giữ" (onPressIn)
  const handlePressIn = () => {
    Animated.spring(scaleValue, {
      toValue: 0.9, 
      tension: 50,
      friction: 5, 
      useNativeDriver: true, 
    }).start();
  };

  // 3. Định nghĩa hàm xử lý khi "nhả tay" (onPressOut)
  const handlePressOut = () => {
    // Dùng Animated.spring để nảy về
    Animated.spring(scaleValue, {
      toValue: 1,
      tension: 40,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  // 4. Tạo style động
  const animatedStyle = {
    transform: [
      {
        scale: scaleValue,
      },
    ],
  };

  return (
    <View style={styles.container}>
      <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut}>
        <Animated.View style={[styles.button, animatedStyle]}>
          <Text style={styles.text}>Press Me!</Text>
        </Animated.View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  button: {
    width: 200,
    height: 80,
    backgroundColor: '#007bff',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  text: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export default SpringButton;