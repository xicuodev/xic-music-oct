import { Animated, Platform } from "react-native"
import { TrackListItem, ItemDivider } from "./TrackListItem"
import { FlatListProps } from "react-native"
import { Track } from "react-native-track-player"
import { useHeaderHeight } from "@react-navigation/elements"
import { useLayoutEffect, useRef } from "react"
import { useStackScreenWithSearchBarOptions } from "@/constants/layout"
import { useNavigation } from "expo-router"

export type TrackListProps = Partial<FlatListProps<Track>> & { data: Track[] }

export const TrackList = ({ data, ...props }: TrackListProps) => {
    const headerHeight = useHeaderHeight()

    const handleTrackSelect = (track: Track) => {
        console.log(track)
    }

    const scrollY = useRef(new Animated.Value(0)).current;
    const { options } = useStackScreenWithSearchBarOptions({ 
        title: '曲目',
        scrollY
    })
    const navigation = useNavigation()
    useLayoutEffect(() => {
        navigation.setOptions(options)
    }, [navigation, options])
    const handleScroll = Animated.event(
        [{ nativeEvent: { contentOffset: { y: scrollY } } }],
        { useNativeDriver: false }
    )

    return <Animated.FlatList
        data={data}
        renderItem={({ item: track }) =>
            <TrackListItem
                track={track}
                onTrackSelect={handleTrackSelect}
            />}
        ItemSeparatorComponent={() => <ItemDivider />}
        contentContainerStyle={{
            paddingTop: Platform.OS === 'ios' ? 0 : headerHeight,
            paddingBottom: 120
        }}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        {...props}
    />
}