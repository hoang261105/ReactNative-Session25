import React, { useRef } from 'react';
import {
  View,
  Button,
  StyleSheet,
  Animated,
  SafeAreaView,
} from 'react-native';

const WidthToggle = () => {
  const widthAnim = useRef(new Animated.Value(100)).current;

  const isToggledRef = useRef(false);

  // 3. Hàm xử lý khi nhấn nút
  const handleToggle = () => {
    const targetWidth = isToggledRef.current ? 100 : 250;

    isToggledRef.current = !isToggledRef.current;

    Animated.timing(widthAnim, {
      toValue: targetWidth, 
      duration: 1000, 
      
      useNativeDriver: false, 
    }).start(); 
  };

  const animatedStyle = {
    width: widthAnim, 
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.box, animatedStyle]} />

      <View style={styles.buttonContainer}>
        <Button title="Toggle Width" onPress={handleToggle} />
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
  },
  box: {
    height: 100,
    backgroundColor: 'blue',
  },
  buttonContainer: {
    marginTop: 30, 
  },
});

export default WidthToggle;