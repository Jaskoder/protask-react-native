import { StyleSheet } from "react-native";

export const colorVars = {
    COLOR_GREEN_50: "hsl(140, 10%, 5%)",
    COLOR_GREEN_100: "hsl(140, 10%, 10%)",
    COLOR_GREEN_150: "hsl(140, 10%, 15%)",
    COLOR_GREEN_500 : "hsl(140, 50%, 50%)",
    COLOR_GREEN_300 : "hsl(140, 50%, 30%)",

    COLOR_YELLOW_500 : "hsl(61, 50%, 50%)",
    COLOR_YELLOW_300 : "hsl(61, 50%, 30%)",
    COLOR_BLUE_500 : "hsl(220, 50%, 50%)",
    COLOR_BLUE_300 : "hsl(220, 50%, 30%)",
    COLOR_RED_500 : "hsl(0, 50%, 50%)",

    COLOR_TEXT_900: "hsl(140, 10%, 90%)",
    COLOR_TEXT_700: "hsl(140, 10%, 70%)",
    COLOR_TEXT_300: "hsl(140, 10%, 30%)",

}

export const style = {
    mainView: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap : 8,
        padding: 8,
        backgroundColor: colorVars.COLOR_GREEN_50
    },
    textColor: {
        color: colorVars.COLOR_TEXT_700
    }
}
