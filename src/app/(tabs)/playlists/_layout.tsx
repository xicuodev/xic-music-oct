import { useStackScreenWithSearchBarOptions } from "@/constants/layout"
import { defaultStyles } from "@/styles"
import { Stack } from "expo-router"
import { Platform, View } from "react-native"

const PlaylistsScreenLayout = () => {
    const title = 'Playlists'
    return <View style={defaultStyles.container}>
        <Stack>
            <Stack.Screen name="index" options={{
                ...useStackScreenWithSearchBarOptions({ title }),
                headerTitle: title
            }} />
        </Stack>
    </View>
}

export default PlaylistsScreenLayout