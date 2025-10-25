import { defaultStyles } from "@/styles"
import { TrackList } from "@/components/TrackList"
import { screenPadding } from "@/constants/tokens"
import { useNavigationSearch } from "@/hooks/useNavigationSearch"
import { useMemo } from "react"
import { tracks } from "@/constants/tracks"
import { trackFilter } from "@/utils/filters"

const TracksScreen = () => {
    const search = useNavigationSearch({
        searchBarOptions: {
            placeholder: '搜索曲目（标题、艺术家、专辑…）'
        }
    })
    const filteredTracks = useMemo(() => {
        if (!search) return tracks
        return tracks.filter(track => trackFilter(search, track))
    }, [search])
    return <TrackList
        data={filteredTracks}
        contentInsetAdjustmentBehavior="automatic"
        style={{
            ...defaultStyles.container,
            paddingHorizontal: screenPadding.horizontal
        }}
    />
}

export default TracksScreen