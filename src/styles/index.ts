import { colors, fontSize } from "@/constants/tokens"
import { StyleSheet } from "react-native"

export const defaultStyles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background
    },
    text: {
        fontSize: fontSize.m,
        color: colors.text
    }
})

export const utilsStyles = StyleSheet.create({
    itemDivider: {
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: colors.textMuted
    }
})