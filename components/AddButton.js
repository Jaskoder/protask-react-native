import { Pressable, Text } from "react-native";
import { colorVars } from "../styles";

function AddButton({...props}) {
    return (
        <Pressable {...props} style={style.pressable}>
            <Text style={style.text}>Create</Text>
        </Pressable>
    )
}

const style = {

    pressable : {
        height : 48,
        width : 128,
        backgroundColor : colorVars.COLOR_GREEN_150,
        alignItems : 'center',
        justifyContent : 'center',
        borderRadius : 24,
        position : 'absolute',
        right : 16,
        bottom : 16,
    },

    text : {
        fontSize : 16,
        fontWeight : 'bold',
        color : colorVars.COLOR_TEXT_700
    }
}

export default AddButton