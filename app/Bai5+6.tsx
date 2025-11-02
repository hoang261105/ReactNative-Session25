import React, { useRef, useState } from 'react';
import {
  View,
  Button,
  StyleSheet,
  Animated,
  Text,
  Pressable,
} from 'react-native';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const ModalWithOverlay = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const slideAnim = useRef(new Animated.Value(300)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;

  const openModal = () => {
    setIsModalVisible(true);

    Animated.parallel([
      Animated.spring(slideAnim, {
        toValue: 0, 
        tension: 40,
        friction: 8,
        useNativeDriver: true,
      }),

      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeModal = () => {
    Animated.parallel([
      
      Animated.timing(slideAnim, {
        toValue: 300,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0, // Về 0
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(({ finished }) => {
      if (finished) {
        setIsModalVisible(false);
      }
    });
  };

  const modalStyle = {
    transform: [{ translateY: slideAnim }],
  };

  const overlayStyle = {
    opacity: opacityAnim,
  };

  return (
    <View style={styles.container}>
      <View style={styles.mainContent}>
        <Button title="Open Modal" onPress={openModal} />
      </View>

      <AnimatedPressable
        style={[styles.overlay, overlayStyle]}
        onPress={closeModal} 
        pointerEvents={isModalVisible ? 'auto' : 'none'}
      />

      <Animated.View style={[styles.modal, modalStyle]}>
        <Text style={styles.modalText}>Đây là Modal!</Text>
        <Button title="Close Modal" onPress={closeModal} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef5ff',
  },
  mainContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', 
  },
  modal: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 300,
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    alignItems: 'center',
    elevation: 10,
  },
  modalText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
  },
});

export default ModalWithOverlay;