import { colors, fontSize } from "@/constants/tokens"
import { defaultStyles, utilsStyles } from "@/styles"
import { TouchableHighlight } from "react-native"
import { View, Text, StyleSheet } from "react-native"
import { Image } from "expo-image"
import { Track, useActiveTrack } from "react-native-track-player"
import { Entypo } from "expo-vector-icons"

export type TrackListItemProps = {
    track: Track
    onTrackSelect: (track: Track) => void
}

export const ItemDivider = () =>
    <View style={{ ...utilsStyles.itemDivider, marginLeft: 60 }} />

const blurhash = 'eLE3n[DjH=tSo#5YZ~DhtStS_NROjDtSs:o~IUtQo#IUxvjEWXa~V?';

export const TrackListItem = ({ track, onTrackSelect: handleTrackSelect }: TrackListItemProps) => {
    const isActiveTrack = useActiveTrack()?.id === track.id

    return <TouchableHighlight
        onPress={() => handleTrackSelect(track)}
        style={{ flex: 1 }}
        activeOpacity={0.5}
        underlayColor='transparent'
    >
        <View style={styles.trackItemContainer}>
            {/* track artwork */}
            <View>
                <Image
                    source={track.artwork}
                    placeholder={{ blurhash }}
                    contentFit="contain"
                    transition={500}
                    style={styles.trackArtworkImage}
                />
            </View>
            {/* track title + artist */}
            <View style={{ flexGrow: 1, flexShrink: 1 }}>
                <Text
                    numberOfLines={1}
                    style={{
                        ...styles.trackTitleText,
                        color: isActiveTrack ? colors.primary : colors.text
                    }}
                >{track.title}</Text>
                <Text
                    numberOfLines={1}
                    style={styles.trackArtistText}
                >{track.artist}</Text>
            </View>
            {/* track controls */}
            <View>
                <Entypo name="dots-three-horizontal" size={20} color={colors.icon} />
            </View>
        </View>
    </TouchableHighlight>
}

const styles = StyleSheet.create({
    trackItemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 10
    },
    trackArtworkImage: {
        width: 50,
        height: 50,
        borderRadius: 8
    },
    trackTitleText: {
        ...defaultStyles.text,
        fontSize: fontSize.s,
        fontWeight: 'bold'
    },
    trackArtistText: {
        ...defaultStyles.text,
        color: colors.textMuted,
        fontSize: fontSize.s,
        marginTop: 4
    }
})