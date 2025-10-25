import { useStackScreenWithSearchBarOptions } from "@/constants/layout"
import { defaultStyles } from "@/styles"
import { Stack } from "expo-router"
import { View } from "react-native"

const TracksScreenLayout = () => {
    const title = 'Tracks'
    const {options} = useStackScreenWithSearchBarOptions({ title })
    return <View style={defaultStyles.container}>
        <Stack>
            <Stack.Screen name="index" options={{
                ...options,
                headerTitle: title
            }} />
        </Stack>
    </View>
}

export default TracksScreenLayout