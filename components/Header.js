import { View, Text, Pressable } from "react-native";
import { colorVars } from "../styles";

function Header({ ...props }) {
    return (
        <View style={headerStyle.wrapper}>
            <Text style={headerStyle.logo}>ProTask</Text>
            <Pressable style={headerStyle.pressable}>
                <Text style={headerStyle.text}>...</Text>
            </Pressable>
        </View>
    )
}

const headerStyle = {

    wrapper: {
        height: 56,
        width: '100%',
        backgroundColor: colorVars.COLOR_GREEN_100,
        borderRadius: 8,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 8,
    },

    logo: {
        fontSize: 16,
        fontWeight: 'bold',
        color: colorVars.COLOR_TEXT_700
    },
    pressable : {
        height : 48,
        width : 48,
        backgroundColor : colorVars.COLOR_GREEN_150,
        color : colorVars.COLOR_TEXT_700,
        alignItems : 'center',
        justifyContent : 'center',
        borderRadius : '50%'
    },
    text : {
        color : colorVars.COLOR_TEXT_700
    }
}

export default Header;