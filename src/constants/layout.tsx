import { NativeStackNavigationOptions } from "@react-navigation/native-stack"
import { colors, fontSize } from "./tokens"
import { Text, Platform, TextInput, Animated, StyleSheet, View } from 'react-native'
import BlurView from "@sbaiahmed1/react-native-blur"

// 滚动阈值，用于判断何时开始收起大标题
const SCROLL_COLLAPSE_THRESHOLD = 100;

export const useStackScreenWithSearchBarOptions = (
    { title, searchBarPlaceholder, scrollY }: {
        title?: string
        searchBarPlaceholder?: string,
        scrollY?: Animated.Value
    }
): {
    options: NativeStackNavigationOptions
} => {
    return {
        options: Platform.OS === 'ios' ? iosOptions
            : { ...androidOptions({ title, searchBarPlaceholder, scrollY }) }
    }
}

const iosOptions: NativeStackNavigationOptions = {
    headerLargeTitle: true,
    headerLargeStyle: {
        backgroundColor: colors.background
    },
    headerLargeTitleStyle: {
        color: colors.text
    },
    headerTintColor: colors.text,
    headerTransparent: true,
    headerBlurEffect: 'prominent',
    headerShadowVisible: false
}

const androidOptions = (
    { title, searchBarPlaceholder, scrollY }: {
        title?: string,
        searchBarPlaceholder?: string,
        scrollY?: Animated.Value
    }
): NativeStackNavigationOptions => {
    title = title || 'Default Title'

    //header平移插值
    const translateY = scrollY ? scrollY.interpolate({
        inputRange: [0, SCROLL_COLLAPSE_THRESHOLD],
        // 从 0 向上平移 100
        outputRange: [0, -100],
        extrapolate: 'clamp',
    }) : 0;

    //大标题透明度插值
    const largeOpacity = scrollY ? scrollY.interpolate({
        // 稍早开始渐隐
        inputRange: [0, SCROLL_COLLAPSE_THRESHOLD * 0.5, SCROLL_COLLAPSE_THRESHOLD],
        // 从完全显示到完全透明
        outputRange: [1, 0.5, 0],
        extrapolate: 'clamp',
    }) : 1;

    //小标题透明度插值
    const smallOpacity = scrollY ? scrollY.interpolate({
        inputRange: [0, SCROLL_COLLAPSE_THRESHOLD * 0.8, SCROLL_COLLAPSE_THRESHOLD],
        // 滚动到快收起时，小标题开始出现
        outputRange: [0, 0.5, 1],
        extrapolate: 'clamp',
    }) : 0;

    return ({
        statusBarStyle: 'auto',
        headerTransparent: true,
        header: () => <Animated.View style={{
            paddingTop: SCROLL_COLLAPSE_THRESHOLD + 50,
            transform: [{ translateY }],
            overflow: 'hidden'
        }}>
            {/* 大标题 */}
            <Animated.View style={{
                opacity: largeOpacity,
                position: 'absolute',
                bottom: 70
            }}>
                <Text style={{
                    color: colors.text,
                    fontSize: fontSize.xxl,
                    fontWeight: 'bold',
                    marginLeft: 20
                }}>{title}</Text>
            </Animated.View>
            {/* 小标题 (收起后显示的标题) */}
            <Animated.View style={{ opacity: smallOpacity }}>
                <Text
                    numberOfLines={1}
                    style={{
                        color: colors.text,
                        fontSize: fontSize.s,
                        textAlign: 'center',
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: 0,
                        display: 'flex',
                        justifyContent: 'center'
                    }}
                >{title}</Text>
            </Animated.View>
            {/* 搜索框 */}
            <TextInput
                placeholder={searchBarPlaceholder || '搜索关键字……'}
                placeholderTextColor={colors.textMuted}
                cursorColor={colors.primary}
                selectionColor={colors.primary}
                selectionHandleColor={colors.primary}
                underlineColorAndroid="rgba(80,80,80,.1)"
                disableFullscreenUI={true}
                style={{
                    backgroundColor: 'rgba(80,80,80,.5)',
                    fontSize: fontSize.s,
                    color: colors.text,
                    marginHorizontal: 18,
                    marginVertical: 10,
                    paddingHorizontal: 14,
                    paddingVertical: 6,
                    borderRadius: 10
                }}
            ></TextInput>
            <Animated.View style={{
                ...StyleSheet.absoluteFillObject,
                opacity: smallOpacity,
                zIndex: -1
            }}>
                <BlurView blurAmount={40} blurType='dark' style={{
                    ...StyleSheet.absoluteFillObject,
                    transform: [{ translateY: 100 }]
                }}/>
            </Animated.View>
        </Animated.View>
    })
}