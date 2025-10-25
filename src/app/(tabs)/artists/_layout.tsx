import { useStackScreenWithSearchBarOptions } from "@/constants/layout"
import { defaultStyles } from "@/styles"
import { Stack } from "expo-router"
import { View } from "react-native"

const ArtistsScreenLayout = () => {
    const title = 'Artists'

    return <View style={defaultStyles.container}>
        <Stack>
            <Stack.Screen name="index" options={{
                ...useStackScreenWithSearchBarOptions({ title }),
                headerTitle: title
            }} />
        </Stack>
    </View>
}

export default ArtistsScreenLayout