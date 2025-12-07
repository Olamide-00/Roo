import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, ScrollView, Easing } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../../../../constant/color';

// Enhanced Sender message skeleton with multiple animations
const SenderMessageSkeleton: React.FC<{ widthPercentage?: number; delay?: number }> = ({ 
  widthPercentage = 70, 
  delay = 0 
}) => {
  const translateX = useRef(new Animated.Value(-100)).current;
  const scale = useRef(new Animated.Value(0.9)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const shimmerAnim = Animated.loop(
      Animated.timing(translateX, {
        toValue: 100,
        duration: 1500,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    const entranceAnim = Animated.parallel([
      Animated.timing(scale, {
        toValue: 1,
        duration: 300,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
        delay,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
        delay,
      })
    ]);

    const timer = setTimeout(() => {
      entranceAnim.start();
      shimmerAnim.start();
    }, delay);

    return () => {
      clearTimeout(timer);
      shimmerAnim.stop();
    };
  }, []);

  return (
    <Animated.View style={[
      senderStyles.container, 
      { 
        opacity,
        transform: [{ scale }] 
      }
    ]}>
      <View style={[senderStyles.messageBubble, { maxWidth: `${widthPercentage}%` }]}>
        <Animated.View
          style={{
            transform: [{ translateX }],
            width: '200%',
            height: '100%',
          }}
        >
          <LinearGradient
            colors={[
              'transparent', 
              'rgba(255, 255, 255, 0.4)', 
              'rgba(255, 255, 255, 0.6)', 
              'rgba(255, 255, 255, 0.4)', 
              'transparent'
            ]}
            locations={[0, 0.2, 0.5, 0.8, 1]}
            style={senderStyles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          />
        </Animated.View>
      </View>
      
      <View style={senderStyles.timeSkeleton}>
        <Animated.View
          style={{
            transform: [{ translateX }],
            width: '200%',
            height: '100%',
          }}
        >
          <LinearGradient
            colors={[
              'transparent', 
              'rgba(255, 255, 255, 0.3)', 
              'rgba(255, 255, 255, 0.5)', 
              'rgba(255, 255, 255, 0.3)', 
              'transparent'
            ]}
            locations={[0, 0.2, 0.5, 0.8, 1]}
            style={senderStyles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          />
        </Animated.View>
      </View>
    </Animated.View>
  );
};

// Enhanced Receiver message skeleton
const ReceiverMessageSkeleton: React.FC<{ widthPercentage?: number; delay?: number }> = ({ 
  widthPercentage = 70, 
  delay = 0 
}) => {
  const translateX = useRef(new Animated.Value(-100)).current;
  const scale = useRef(new Animated.Value(0.9)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const shimmerAnim = Animated.loop(
      Animated.timing(translateX, {
        toValue: 100,
        duration: 1500,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    const entranceAnim = Animated.parallel([
      Animated.timing(scale, {
        toValue: 1,
        duration: 300,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
        delay,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
        delay,
      })
    ]);

    const timer = setTimeout(() => {
      entranceAnim.start();
      shimmerAnim.start();
    }, delay);

    return () => {
      clearTimeout(timer);
      shimmerAnim.stop();
    };
  }, []);

  return (
    <Animated.View style={[
      receiverStyles.container, 
      { 
        opacity,
        transform: [{ scale }] 
      }
    ]}>
      <View style={receiverStyles.avatar}>
        <Animated.View
          style={{
            transform: [{ translateX }],
            width: '200%',
            height: '100%',
          }}
        >
          <LinearGradient
            colors={[
              'transparent', 
              'rgba(255, 255, 255, 0.3)', 
              'rgba(255, 255, 255, 0.5)', 
              'rgba(255, 255, 255, 0.3)', 
              'transparent'
            ]}
            locations={[0, 0.2, 0.5, 0.8, 1]}
            style={receiverStyles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          />
        </Animated.View>
      </View>
      
      <View style={receiverStyles.content}>
        <View style={[receiverStyles.messageBubble, { maxWidth: `${widthPercentage}%` }]}>
          <Animated.View
            style={{
              transform: [{ translateX }],
              width: '200%',
              height: '100%',
            }}
          >
            <LinearGradient
              colors={[
                'transparent', 
                'rgba(255, 255, 255, 0.4)', 
                'rgba(255, 255, 255, 0.6)', 
                'rgba(255, 255, 255, 0.4)', 
                'transparent'
              ]}
              locations={[0, 0.2, 0.5, 0.8, 1]}
              style={receiverStyles.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            />
          </Animated.View>
        </View>
        
        <View style={receiverStyles.timeSkeleton}>
          <Animated.View
            style={{
              transform: [{ translateX }],
              width: '200%',
              height: '100%',
            }}
          >
            <LinearGradient
              colors={[
                'transparent', 
                'rgba(255, 255, 255, 0.3)', 
                'rgba(255, 255, 255, 0.5)', 
                'rgba(255, 255, 255, 0.3)', 
                'transparent'
              ]}
              locations={[0, 0.2, 0.5, 0.8, 1]}
              style={receiverStyles.gradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            />
          </Animated.View>
        </View>
      </View>
    </Animated.View>
  );
};

// Animated input skeleton
const AnimatedInputSkeleton: React.FC = () => {
  const translateX = useRef(new Animated.Value(-100)).current;
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const shimmerAnim = Animated.loop(
      Animated.timing(translateX, {
        toValue: 100,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    const pulseAnim = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.02,
          duration: 800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 800,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    );

    shimmerAnim.start();
    pulseAnim.start();

    return () => {
      shimmerAnim.stop();
      pulseAnim.stop();
    };
  }, []);

  return (
    <View style={chatScreenStyles.inputContainer}>
      <Animated.View 
        style={[
          chatScreenStyles.inputSkeleton, 
          { transform: [{ scale: pulse }] }
        ]}
      >
        <Animated.View
          style={{
            transform: [{ translateX }],
            width: '200%',
            height: '100%',
          }}
        >
          <LinearGradient
            colors={[
              'transparent', 
              'rgba(255, 255, 255, 0.3)', 
              'rgba(255, 255, 255, 0.5)', 
              'rgba(255, 255, 255, 0.3)', 
              'transparent'
            ]}
            locations={[0, 0.2, 0.5, 0.8, 1]}
            style={chatScreenStyles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          />
        </Animated.View>
      </Animated.View>
      
      <Animated.View 
        style={[
          chatScreenStyles.sendButtonSkeleton, 
          { transform: [{ scale: pulse }] }
        ]}
      >
        <Animated.View
          style={{
            transform: [{ translateX }],
            width: '200%',
            height: '100%',
          }}
        >
          <LinearGradient
            colors={[
              'transparent', 
              'rgba(255, 255, 255, 0.4)', 
              'rgba(255, 255, 255, 0.6)', 
              'rgba(255, 255, 255, 0.4)', 
              'transparent'
            ]}
            locations={[0, 0.2, 0.5, 0.8, 1]}
            style={chatScreenStyles.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          />
        </Animated.View>
      </Animated.View>
    </View>
  );
};

// Main chat conversation skeleton with staggered animations
export const LoadingView: React.FC = () => {
  const messages = [
    { type: 'receiver', width: 60, delay: 50 },
    { type: 'sender', width: 50, delay: 200 },
    { type: 'receiver', width: 75, delay: 300 },
    { type: 'sender', width: 65, delay: 400 },
    { type: 'receiver', width: 55, delay: 500 },
    { type: 'sender', width: 45, delay: 600 },
    { type: 'receiver', width: 70, delay: 700 },
    { type: 'sender', width: 60, delay: 800 },
    { type: 'receiver', width: 80, delay: 900 },
    { type: 'sender', width: 40, delay: 1000 },
    { type: 'receiver', width: 65, delay: 1100 },
    { type: 'sender', width: 55, delay: 1200 },
    { type: 'receiver', width: 75, delay: 1300 },
    { type: 'sender', width: 50, delay: 1400 },
    { type: 'receiver', width: 60, delay: 1500 },
    { type: 'sender', width: 70, delay: 1600 },
    { type: 'receiver', width: 45, delay: 1700 },
    { type: 'sender', width: 65, delay: 1800 },
  ];

  return (
    <View style={chatScreenStyles.container}>
      <ScrollView 
        style={chatScreenStyles.scrollView}
        contentContainerStyle={chatScreenStyles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {messages.map((msg, index) =>
          msg.type === 'receiver' ? (
            <ReceiverMessageSkeleton
              key={index}
              widthPercentage={msg.width}
              delay={msg.delay}
            />
          ) : (
            <SenderMessageSkeleton
              key={index}
              widthPercentage={msg.width}
              delay={msg.delay}
            />
          )
        )}
      </ScrollView>

      <AnimatedInputSkeleton />
    </View>
  );
};

// Enhanced Styles
const senderStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginVertical: 8,
    paddingHorizontal: 16,
  },
  messageBubble: {
    height: 44,
    backgroundColor: COLORS.brand + '20',
    borderRadius: 22,
    borderBottomRightRadius: 8,
    padding: 12,
    overflow: 'hidden',
    marginLeft: 80,
    shadowColor: COLORS.brand + '40',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  timeSkeleton: {
    width: 36,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.gray + '12',
    marginLeft: 10,
    marginTop: 6,
    overflow: 'hidden',
    alignSelf: 'flex-end',
  },
  gradient: {
    width: '100%',
    height: '100%',
  },
});

const receiverStyles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    marginVertical: 8,
    paddingHorizontal: 16,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.gray + '12',
    marginRight: 12,
    overflow: 'hidden',
    alignSelf: 'flex-end',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  content: {
    flex: 1,
    maxWidth: '80%',
  },
  messageBubble: {
    height: 44,
    backgroundColor: COLORS.gray + '10',
    borderRadius: 22,
    borderBottomLeftRadius: 8,
    padding: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  timeSkeleton: {
    width: 36,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.gray + '12',
    marginTop: 6,
    overflow: 'hidden',
  },
  gradient: {
    width: '100%',
    height: '100%',
  },
});

const chatScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    maxHeight: '65%',
    minHeight: 500,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 20,
    paddingBottom: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.lightGray + '80',
    gap: 16,
    backgroundColor: COLORS.white,
  },
  inputSkeleton: {
    flex: 1,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.gray + '8',
    overflow: 'hidden',
  },
  sendButtonSkeleton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.gray + '12',
    overflow: 'hidden',
  },
  gradient: {
    width: '100%',
    height: '100%',
  },
});