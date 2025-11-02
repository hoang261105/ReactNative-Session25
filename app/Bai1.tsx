import React, { useRef } from "react";
import { View, StyleSheet, Pressable, Animated, Text } from "react-native";
import { AntDesign } from "@expo/vector-icons";
const AnimatedIcon = Animated.createAnimatedComponent(AntDesign);

const LikeButtonScale = () => {
  const scaleValue = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 1.3,
        duration: 150,
        useNativeDriver: true,
      }),
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const animatedStyle = {
    transform: [
      {
        scale: scaleValue,
      },
    ],
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={handlePress}>
        <AnimatedIcon
          name="heart"
          size={100}
          color="#e91e63"
          style={animatedStyle}
        />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
  },
});

export default LikeButtonScale;
