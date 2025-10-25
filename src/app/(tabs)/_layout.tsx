import { colors, fontSize } from "@/constants/tokens"
import { Tabs } from "expo-router"
import { FontAwesome, FontAwesome6 } from "@expo/vector-icons"
import BlurView from "@sbaiahmed1/react-native-blur"
import { StyleSheet } from 'react-native'

const TabsNavigation = () => {
    return <Tabs screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarLabelStyle: {
            fontSize: fontSize.s,
            fontWeight: 'bold'
        },
        tabBarStyle: {
            position: 'absolute',
            borderTopWidth: 0,
            paddingTop: 4,
            height: 70,
            overflow: 'hidden',
            marginHorizontal: 20,
            marginBottom: 40,
            borderRadius: 20,
            boxShadow: '0 5px 10px rgba(0, 0, 0, 0.2)'
        },
        tabBarBackground: () =>
            <BlurView
                blurAmount={50}
                blurType='dark'
                style={{
                    ...StyleSheet.absoluteFillObject
                }}
            />
    }}>
        <Tabs.Screen name="favorites" options={{
            title: "最爱",
            tabBarIcon: ({ color }) =>
                <FontAwesome name="star" size={fontSize.m} color={color} />
        }} />
        <Tabs.Screen name="playlists" options={{
            title: "播放列表",
            tabBarIcon: ({ color }) =>
                <FontAwesome name="th-list" size={fontSize.m} color={color} />
        }} />
        <Tabs.Screen name="(tracks)" options={{
            title: "曲目",
            tabBarIcon: ({ color }) =>
                <FontAwesome6 name="music" size={fontSize.m} color={color} />
        }} />
        <Tabs.Screen name="artists" options={{
            title: "艺术家",
            tabBarIcon: ({ color }) =>
                <FontAwesome6 name="users" size={fontSize.m} color={color} />
        }} />
    </Tabs >
}

export default TabsNavigation