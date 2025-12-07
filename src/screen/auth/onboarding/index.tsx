import React, { useRef, useState } from "react";
import {
  View,
  FlatList,
  Image,
  Dimensions,
  TouchableOpacity,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from "react-native";
import { BlurView } from "expo-blur";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import { Ionicons } from "@expo/vector-icons";

import { onboardingData } from "../../../constant/data";
import { BoldText, RegularText } from "../../../component/common/text";
import { styles } from "./style";

const { width } = Dimensions.get("window");

import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../../navigation/root/rootNavigation";
import { useAuthActions } from "../../../store/useData.store";
import { SafeAreaView } from "react-native-safe-area-context";

type OnboardingScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Onboarding"
>;

interface Props {
  navigation: OnboardingScreenNavigationProp;
}

const Onboarding = ({ navigation }: Props) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  //onbaording state
  const { setIsOnboarded } = useAuthActions();

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      setIsOnboarded(true);
      navigation.replace("GetStarted");
    }
  };

  const renderItem = ({ item }: any) => (
    <View style={{ width, height: hp("100%") }}>
      {/* <Image source={item.photo} style={styles.photo} /> */}
      <BlurView intensity={40} tint="dark" style={styles.container}>
        <View style={styles.contentContainer}>
          <BoldText size="xl" color="white">
            {item.title}
          </BoldText>
          <RegularText size="md" color="white">
            {item.description}
          </RegularText>
        </View>

        <View style={styles.footer}>
          <View style={styles.dots}>
            {onboardingData.map((_, index) => (
              <View
                key={index}
                style={[styles.dot, currentIndex === index && styles.activeDot]}
              />
            ))}
          </View>

          {currentIndex === onboardingData.length - 1 ? (
            <TouchableOpacity
              onPress={handleNext}
              style={styles.getStartedButton}
            >
              <RegularText size="sm" color="white">
                Get Started
              </RegularText>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity onPress={handleNext} style={styles.nextButton}>
              <Ionicons name="arrow-forward" size={24} color="#fff" />
            </TouchableOpacity>
          )}
        </View>
      </BlurView>
    </View>
  );

  return (
    <SafeAreaView style={styles.root}>
      <FlatList
        ref={flatListRef}
        data={onboardingData}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      />
    </SafeAreaView>
  );
};

export default Onboarding;
