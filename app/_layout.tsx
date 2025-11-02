import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import LikeButtonScale from "./Bai1";
import { ScrollView, Text, View } from "react-native";
import WidthToggle from "./Bai2";
import LoadingSpinner from "./Bai3";
import ProgressBar from "./Bai4";
import SlideUpModal from "./Bai5+6";
import ModalWithOverlay from "./Bai5+6";
import SpringButton from "./Bai7";
import ToastNotification from "./Bai8";

export default function RootLayout() {
  return (
    <SafeAreaView>
      <ScrollView>
        <View>
          <Text>Bài 1</Text>
          <LikeButtonScale />
        </View>

        <View>
          <Text>Bài 2</Text>
          <WidthToggle/>
        </View>

        <View>
          <Text>Bài 3</Text>
          <LoadingSpinner/>
        </View>

        <View>
          <Text>Bài 4</Text>
          <ProgressBar/>
        </View>

        <View>
          <Text>Bài 5 + 6</Text>
          <ModalWithOverlay/>
        </View>

        <View>
          <Text>Bài 7</Text>
          <SpringButton/>
        </View>

        <View>
          <Text>Bài 8</Text>
          <ToastNotification/>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
