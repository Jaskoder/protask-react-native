import { View, Text, Pressable } from "react-native";
import { colorVars } from "../styles";
import { Helpers } from "./utils/helpers";

function TaskList({ task, isFirst, isLast, onTouchStart }) {

    const customStyle = isFirst ? style.first : isLast ? style.last : {};
    const properDate = Helpers.getProperDate(task.createdAt).toString();

    return (
        <View style={[style.main, customStyle]} onTouchStart={onTouchStart}>
            <View style={style.numView}>
                <Text style={style.text.num}>{task.i}</Text>
            </View>
            <View style={style.titleView}>
                <Text style={style.text.title}>{task.title}</Text>
                <Text style={style.text.date}>{properDate}</Text>
            </View>
            <Pressable style={style.pressable}>
                <Text style={style.text.pressable}>Edit</Text>
            </Pressable>
        </View>
    )
}

const style = {
    main: {
        backgroundColor: colorVars.COLOR_GREEN_150,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 56,
        marginTop: 8,
        paddingLeft: 16,
        paddingRight: 16,
    },

    titleView: {
        width: 260,
        height : 48,
        alignItems : 'start',
        justifyContent : 'centert'
    },

    numView: {
        width: 24,
    },

    pressable: {
        height: 32,
        width: 48,
        backgroundColor: colorVars.COLOR_GREEN_300,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center'
    },

    first: {
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
    },


    last: {
        borderBottomLeftRadius: 16,
        borderBottomRightRadius: 16,
    },

    text: {
        num: {
            color: colorVars.COLOR_TEXT_700,
            fontWeight: 'bold'
        },
        title: {
            fontSize: 18,
            color: colorVars.COLOR_TEXT_900
        },
        date: {
            color: colorVars.COLOR_TEXT_300,
            width : '100%'
        },
        pressable: {
            color: colorVars.COLOR_TEXT_900
        }
    }
}


export default TaskList;