import { View, Text } from "react-native";
import { colorVars } from "../styles";

function Box({ cat }) {

    const catColor = cat === "green" ? style.textGreen : cat === "yellow" ? style.textYellow : style.textBlue;
    return (
        <View style={style.box}>
            <Text style={[
                style.boxBigText,
                catColor
            ]}>0/0</Text>
            <Text style={style.percent(cat)}>100%</Text>
            <Text style={style.percent(cat)}>completed</Text>
        </View>
    )
}

function DashBoard() {
    return (
        <View style={style.dashboard}>
            <Box cat="green"></Box>
            <Box cat="yellow"></Box>
            <Box cat="blue"></Box>
        </View>
    )
}

const style = {
    dashboard: {
        height: 128,
        width: '100%',
        backgroundColor: colorVars.COLOR_GREEN_100,
        borderRadius: 8,
        flexDirection: 'row'
    },

    box: {
        alignItems: 'center',
        justifyContent: 'center',
        width: `${100 / 3}%`
    },

    boxBigText: {
        fontSize: 32,
        fontWeight: "bold",
    },
    textColor: {
        color: colorVars.COLOR_TEXT_700
    },
    textGreen: {
        color: colorVars.COLOR_GREEN_500
    },
    textYellow: {
        color: colorVars.COLOR_YELLOW_500,
    },
    textBlue: {
        color: colorVars.COLOR_BLUE_500
    },

    percent(cat) {
        return {
            color: cat === "green" ? colorVars.COLOR_GREEN_300 : cat === "yellow" ? colorVars.COLOR_YELLOW_300 : colorVars.COLOR_BLUE_300
        }
    }
}

export default DashBoard