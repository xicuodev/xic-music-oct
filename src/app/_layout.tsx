import { useLogTrackPlayerState } from '@/hooks/useLogTrackPlayerState'
import { useSetupTrackPlayer } from '@/hooks/useSetupTrackPlayer'
import { SplashScreen, Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useCallback } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'

SplashScreen.preventAutoHideAsync()

const App = () => {
	const handleOnTrackPlayerLoaded = useCallback(() => {
		SplashScreen.hideAsync()
	}, [])
	useSetupTrackPlayer({ onLoad: handleOnTrackPlayerLoaded })
	useLogTrackPlayerState()

	return <SafeAreaProvider>
		<RootNavigation />
		<StatusBar style='auto' />
	</SafeAreaProvider>
}

const RootNavigation = () => {
	return <Stack>
		<Stack.Screen name='(tabs)' options={{ headerShown: false }} />
	</Stack>
}

export default App
