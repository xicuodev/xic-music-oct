import { defaultStyles } from "@/styles"
import { useState } from "react"
import { View, Text, Animated, Button } from "react-native"
import { useHeaderHeight } from '@react-navigation/elements'

const ArtistsScreen = () => {
    const headerHeight = useHeaderHeight()

    const position = useState(new Animated.ValueXY({ x: 0, y: 0 }))[0]
    const moveHeaderTitle = () => {
        Animated.timing(position, {
            toValue: { x: 100, y: 100 },
            duration: 1000,
            useNativeDriver: false
        }).start()
    }

    return <View style={{
            ...defaultStyles.container,
            paddingTop: headerHeight
        }}>
        <Animated.View style={position.getLayout()}>
            <Text style={defaultStyles.text}>Artists</Text>
        </Animated.View>
        <Button title="Click Me" onPress={moveHeaderTitle}/>
    </View>
}

export default ArtistsScreen