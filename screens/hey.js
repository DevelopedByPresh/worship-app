import React, { useState, useEffect, useRef } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  Text,
  ScrollView,
  Image,
  Pressable,
} from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import { LinearGradient } from "expo-linear-gradient";
import { scale } from "react-native-size-matters";

import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import Icon2 from "react-native-vector-icons/MaterialIcons";
import Icon4 from "react-native-vector-icons/FontAwesome6";

const { height } = Dimensions.get("window");

export default function Hey() {
  const [text, onChangeText] = useState("");

  const player = useVideoPlayer(require("../assets/videos/cece.mp4"), (player) => {
    player.play();
    player.loop = true;
  });

  const [hearts, setHearts] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [controlsVisible, setControlsVisible] = useState(true);
  const controlsTimeout = useRef(null);

  // floating hearts
  const spawnHeart = (emoji) => {
    const id = Date.now() + Math.random();
    const animatedValue = new Animated.Value(0);
    setHearts((prev) => [...prev, { id, emoji, animatedValue }]);

    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 2500,
      useNativeDriver: true,
    }).start(() => {
      setHearts((prev) => prev.filter((h) => h.id !== id));
    });
  };

  // toast notification
  const spawnToast = (user) => {
    const id = Date.now() + Math.random();
    const animatedValue = new Animated.Value(0);
    setToasts((prev) => [...prev, { id, user, animatedValue }]);

    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 3000,
      useNativeDriver: true,
    }).start(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    });
  };

  // users with profile pics
  useEffect(() => {
    const users = [
      { name: "Blessing", avatar: "https://i.pravatar.cc/100?img=1" },
      { name: "John", avatar: "https://i.pravatar.cc/100?img=2" },
      { name: "Mary", avatar: "https://i.pravatar.cc/100?img=3" },
      { name: "Samuel", avatar: "https://i.pravatar.cc/100?img=4" },
      { name: "Ruth", avatar: "https://i.pravatar.cc/100?img=5" },
      { name: "David", avatar: "https://i.pravatar.cc/100?img=6" },
      { name: "Joy", avatar: "https://i.pravatar.cc/100?img=7" },
      { name: "Daniel", avatar: "https://i.pravatar.cc/100?img=8" },
      { name: "Grace", avatar: "https://i.pravatar.cc/100?img=9" },
      { name: "Michael", avatar: "https://i.pravatar.cc/100?img=10" },
    ];

    let index = 0;
    const interval = setInterval(() => {
      spawnToast(users[index]);
      index = (index + 1) % users.length;
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // cleanup for controls timeout on unmount
  useEffect(() => {
    return () => {
      if (controlsTimeout.current) clearTimeout(controlsTimeout.current);
    };
  }, []);

  // tap to show/hide bottom controls
  const handleScreenTap = () => {
    setControlsVisible(true);
    if (controlsTimeout.current) clearTimeout(controlsTimeout.current);
    controlsTimeout.current = setTimeout(() => {
      setControlsVisible(false);
    }, 3000);
  };

  return (
    <Pressable style={{ flex: 1, backgroundColor: "black" }} onPress={handleScreenTap}>
      {/* Video */}
      <VideoView
        style={StyleSheet.absoluteFill}
        player={player}
        contentFit="cover"
        nativeControls={false}
      />

      {/* TOP BAR — restored */}
      <View
        style={{
          flexDirection: "row",
          paddingHorizontal: scale(20),
          marginTop: scale(40),
          justifyContent: "space-between",
        }}
      >
        <View style={{ flexDirection: "row", gap: scale(10), alignItems: "center" }}>
          <View
            style={{
              flexDirection: "row",
              paddingHorizontal: scale(10),
              alignItems: "center",
              gap: scale(10),
            }}
          >
            <Image
              source={{ uri: "https://i.pravatar.cc/100?img=1" }}
              style={{
                width: scale(30),
                height: scale(30),
                borderRadius: 50,
                resizeMode: "cover",
              }}
            />
            <Text style={{ fontWeight: "600", fontSize: scale(10), color: "white" }}>
              hdhdhjchdj
            </Text>
          </View>
        </View>

        <View style={{ flexDirection: "row", gap: scale(15), alignItems: "center" }}>
          <View
            style={{
              backgroundColor: "gray",
              borderRadius: 5,
              flexDirection: "row",
              gap: scale(3),
              width: scale(37),
              justifyContent: "center",
              alignItems: "center",
              height: scale(25),
            }}
          >
            <Icon name="eye-circle" color="white" />
            <Text style={{ color: "white", fontSize: scale(13) }}>70</Text>
          </View>

          <TouchableOpacity>
            <View
              style={{
                borderRadius: 5,
                backgroundColor: "red",
                width: scale(30),
                justifyContent: "center",
                alignItems: "center",
                height: scale(20),
              }}
            >
              <Text style={{ color: "white", fontWeight: "600", fontSize: scale(9) }}>
                Live
              </Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.8}>
            <Icon4 name="x" size={scale(17)} color="white" />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7}>
            <Icon name="dots-vertical" color="white" size={scale(20)} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom gradient */}
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.6)", "rgba(0,0,0,0.9)"]}
        style={styles.bottomGradient}
      />

      {/* Floating hearts */}
      {hearts.map(({ id, emoji, animatedValue }) => {
        const translateY = animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0, -height * 0.5],
        });
        const opacity = animatedValue.interpolate({
          inputRange: [0, 0.7, 1],
          outputRange: [1, 1, 0],
        });
        const scale = animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [1, 1.8],
        });
        return (
          <Animated.Text
            key={id}
            style={[
              styles.floatingHeart,
              {
                transform: [{ translateY }, { scale }],
                opacity,
                left: 40 + Math.random() * 60,
              },
            ]}
          >
            {emoji}
          </Animated.Text>
        );
      })}

      {/* Toasts */}
      <View style={styles.toastContainer}>
        {toasts.map(({ id, user, animatedValue }) => {
          const translateY = animatedValue.interpolate({
            inputRange: [0, 1],
            outputRange: [0, -120],
          });
          const opacity = animatedValue.interpolate({
            inputRange: [0, 0.8, 1],
            outputRange: [1, 1, 0],
          });
          return (
            <Animated.View
              key={id}
              style={[styles.toast, { opacity, transform: [{ translateY }] }]}
            >
              <Image source={{ uri: user.avatar }} style={styles.toastAvatar} />
              <Text style={styles.toastText}>{user.name} joined</Text>
            </Animated.View>
          );
        })}
      </View>

      {/* Reactions */}
      <View style={styles.reactionsRow}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ alignItems: "center" }}
        >
          {["❤️", "👍", "🔥", "👏", "😂", "🎉", "🙏", "😮"].map((emoji) => (
            <TouchableOpacity
              key={emoji}
              onPress={() => spawnHeart(emoji)}
              style={styles.reactionCircle}
            >
              <Text style={{ fontSize: 24 }}>{emoji}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Bottom Controls — show on tap, auto-hide */}
      {controlsVisible && (
        <View
          style={{
            flexDirection: "row",
            position: "absolute",
            alignItems: "center",
            gap: scale(25),
            left: scale(20),
            bottom: scale(60),
          }}
        >
          <TouchableOpacity activeOpacity={0.7}>
            <TextInput
              style={styles.input}
              onChangeText={onChangeText}
              value={text}
              placeholder="Comment..."
              editable={false}
              placeholderTextColor={"white"}
            />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7}>
            <Icon name="bookmark-box-multiple-outline" color="gray" size={scale(17)} />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7}>
            <Icon2 name="share" color="gray" size={scale(17)} />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7}>
            <Icon2 name="emoji-emotions" size={scale(17)} color="gray" />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.7}>
            <Icon name="bookmark-outline" color="gray" size={scale(17)} />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.3}>
            <Icon name="hand-coin" color="gray" size={scale(17)} />
          </TouchableOpacity>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bottomGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
  },
  floatingHeart: {
    position: "absolute",
    bottom: 80,
    fontSize: 28,
  },
  reactionsRow: {
    position: "absolute",
    bottom: 150,
    left: 20,
    right: 20,
  },
  reactionCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  toastContainer: {
    position: "absolute",
    bottom: 240,
    left: 20,
  },
  toast: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 8,
  },
  toastAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 8,
  },
  toastText: {
    color: "#fff",
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    color: "white",
    width: 120,
  },
});
