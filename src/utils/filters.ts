import { Track } from "react-native-track-player";

export const trackFilter = (search: string, { ...track }: Track) => {
    return track.title?.toLowerCase().includes(search.toLowerCase())
        || track.artist?.toLowerCase().includes(search.toLowerCase())
        || track.album?.toLowerCase().includes(search.toLowerCase())
}
