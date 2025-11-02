import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import { AntDesign } from '@expo/vector-icons';

// 1. Tạo một component Icon có thể nhận giá trị Animated
const AnimatedIcon = Animated.createAnimatedComponent(AntDesign);

const LoadingSpinner = () => {
  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1, 
        duration: 1500, 
        easing: Easing.linear, 
        useNativeDriver: true,
      })
    ).start();
  }, []); 

  const spin = spinValue.interpolate({
    inputRange: [0, 1], 
    outputRange: ['0deg', '360deg'], 
  });

  const animatedStyle = {
    transform: [{ rotate: spin }], 
  };

  return (
    <View style={styles.container}>
      <AnimatedIcon
        name="appstore"
        size={80}
        color="#007bff"
        style={animatedStyle}
      />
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
});

export default LoadingSpinner;