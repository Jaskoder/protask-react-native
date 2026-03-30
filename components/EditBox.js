import { useState } from "react";
import { View, Pressable, Text, TextInput } from "react-native";

import { colorVars } from "../styles";
import TaskManager from "./utils/manager";

function MarkButton({ name, active, onPress }) {

    const textStyle = style.activeMarkButtonText(name);
    const pressableStyle = style.activeMarkButton(name);

    return (
        <Pressable style={[style.markButton, active && pressableStyle]} onPress={() => onPress(name)}>
            <Text style={[style.markButtonText, active && textStyle]}>{name}</Text>
        </Pressable>
    )
}

function EditBox({ inEdit, setInEdit, setTasks, setIsEditBoxActive }) {

    const [clickState, setClickState] = useState({ completed: inEdit.completed, pending: inEdit.pending })
    const handleChangeText = (text) => setInEdit((prev) => ({ ...prev, ["title"]: text }));

    const handlePress = (name) => {

        const oppositeState = name === "completed" ? "pending" : "completed";

        setClickState((prev) => (
            {
                [name]: !prev[name],
                [oppositeState]: false
            }));
        setInEdit((prev) => (
            {
                ...prev, [name]: clickState[name],
                [oppositeState]: false
            }));

    }

    const handleDelUpdated = async (action) => {
        switch (action) {
            case "update":
                await TaskManager.updateTask(inEdit);
                break;
            case "delete":
                await TaskManager.deleteTask(inEdit);
                break;
            default:
                break;
        }
        setTasks(await TaskManager.fetchTasks());
        setIsEditBoxActive(false);
    }

    return (
        <View style={style.mainView}>
            <TextInput
                style={style.textInput}
                placeholder="Edit task"
                value={inEdit.title}
                onChangeText={handleChangeText}
            ></TextInput>
            <View style={style.markButtonView}>
                <MarkButton name="completed" active={inEdit.completed} onPress={handlePress}></MarkButton>
                <MarkButton name="pending" active={inEdit.pending} onPress={handlePress}></MarkButton>
            </View>
            <View style={style.pressableView}>
                <Pressable style={style.pressable("submit")} onPress={async () => await handleDelUpdated("update")}>
                    <Text style={style.pressableText}>Edit</Text>
                </Pressable>
                <Pressable style={style.pressable("delete")} onPress={async () => await handleDelUpdated("delete")}>
                    <Text style={style.pressableText}>Delete</Text>
                </Pressable>
            </View>
        </View>
    )
}


const style = {
    markButton: {
        padding: 8,
        backgroundColor: colorVars.COLOR_GREEN_150,
        borderRadius: 16
    },

    markButtonText: {
        color: colorVars.COLOR_TEXT_300
    },
    activeMarkButton(name) {
        return {
            border: `1px solid ${name === "completed" ? colorVars.COLOR_GREEN_500 : colorVars.COLOR_YELLOW_500}`,
        }
    },
    activeMarkButtonText(name) {
        return {
            color: `${name === "completed" ? colorVars.COLOR_GREEN_500 : colorVars.COLOR_YELLOW_500}`,
        }
    },
    markButtonView: {
        flexDirection: 'row',
        padding: 8,
        gap: 8,
        alignItems: 'center',
        justifyContent: 'center',
        borderBottom: `1px solid ${colorVars.COLOR_TEXT_300}`
    },
    mainView: {
        backgroundColor: colorVars.COLOR_GREEN_50,
        position: 'absolute',
        gap: 8,
        top: '50%',
        width: 300,
        padding: 8,
        borderRadius: 24,
        zIndex: 9999
    },
    textInput: {
        padding: 16,
        backgroundColor: colorVars.COLOR_GREEN_150,
        borderRadius: 32,
        color: colorVars.COLOR_TEXT_900,
        outline: 'none'
    },
    pressableView: {
        flexDirection: 'row',
        gap: 16,
        alignItems: 'center',
        justifyContent: 'center'
    },
    pressable(nat) {
        return {
            padding: 12,
            width: 128,
            borderRadius: 24,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: nat === "submit" ? colorVars.COLOR_GREEN_300 : colorVars.COLOR_RED_500
        }
    },
    pressableText: {
        color: colorVars.COLOR_TEXT_900
    }
}

export default EditBox;