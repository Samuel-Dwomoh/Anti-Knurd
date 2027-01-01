import { View, Text, Pressable, TouchableOpacity } from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";

export default function HomeScreen() {

  const today = new Date().toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'});
  
  const streak = 0;
  const screenTime = "0h 0m";
  const pickups = 0;
  const outdoorTime = "0h 0m";
  const breaks = 0;
  const apps = 0;
  const time = "12:00 PM";

  return (
        <SafeAreaView className="bg-[#F9FAF5] flex-1">

        <View className="mx-3 mt-5 p-2 bg-[#F9FAF5]">

        // Top View starts here
        <View className="top-view flex-row justify-between items-center">

        <View>
          <Text className="text-lg font-semibold">{today}</Text>
        </View>

        <View className="bg-orange-400 px-2 rounded-full">
          <Text className="text-lg font-semibold">{streak}d streak</Text>
        </View>

        </View>

        // Top View ends here


        // Header View starts here
        <View className="mt-5">

        <Text className="text-4xl font-bold text-green-900 pb-2">Time for fresh air</Text>
        <Text className="pb-4">Your workday shield is active. Step outside to unlock a break.</Text>

        <View className="flex-row justify-between gap-3">

        <View className="card1 border p-2 rounded-lg px-3 w-1/2 bg-white">
          <Text className="pb-1">Screen Time</Text>
          <Text className="text-2xl font-bold text-green-900 pb-1">{screenTime}</Text>
          <Text className="pb-1 font-bold text-sm">{pickups} pickups today</Text>
        </View>

        <View className="card2 border p-2 rounded-lg px-3 w-1/2 bg-white">
          <Text className="pb-1">Outdoor Time</Text>
          <Text className="text-2xl font-bold text-green-900 pb-1">{outdoorTime}</Text>
          <Text className="pb-1 font-bold text-sm">{breaks} breaks verified</Text>
        </View>

        </View>

        <View className="mt-6 px-3 py-2 bg-[#DBE5D8] rounded-lg">
          <Text className="font-bold text-xl pb-1">Workday Shield</Text>
          <Text className="pb-4">{apps} apps locked until {time}</Text>
          <Text className="text-sm font-semibold">No timer snoozes. Point your camera at real grass to outdoors to unlock a 15 minute break</Text>
          <TouchableOpacity className="bg-green-900 rounded-xl p-3 mt-3 flex-row justify-center items-center gap-x-2 mb-2" onPress={() => router.push("/scan")}>
            <Ionicons name="camera-outline" size={24} color="white" className="text-center mb-1" />
            <Text className="text-white text-center font-bold">Scan Grass to Unlock</Text>
          </TouchableOpacity>
        </View>

        

        </View>


        </View>

        </SafeAreaView>

  );
}