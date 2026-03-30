import { View, TextInput, Text, Pressable } from "react-native";
import { colorVars } from "../styles";
import { useState } from "react";
import { Task } from "./utils/constants";
import TaskManager from "./utils/manager";

function AddBox({ setTasks, setIsAddBoxActive }) {

    const [title, setTitle] = useState("");

    const handlePress = async () => {
        if (title) {
            const task = new Task(title);

            try {
                await TaskManager.createTask(task);
                
                const tasks = await TaskManager.fetchTasks();

                setTasks(tasks);
                setIsAddBoxActive(false);
            } catch (e) {

            }
        }
    }
    return (
        <View style={style.view}>
            <TextInput
                style={style.textInput}
                placeholder="Title..."
                onChangeText={setTitle}
                value={title}
            ></TextInput>
            <Pressable onPress={handlePress} style={style.pressable.wrapper}>
                <Text style={style.pressable.text}>Submit</Text>
            </Pressable>
        </View>
    )
}

const style = {
    view: {
        backgroundColor: colorVars.COLOR_GREEN_100,
        width: 280,
        padding: 8,
        borderRadius: 8,
        position: 'absolute',
        right: 16,
        bottom: 72
    },

    textInput: {
        backgroundColor: colorVars.COLOR_GREEN_150,
        padding: 14,
        borderRadius: 24,
        color: colorVars.COLOR_TEXT_300
    },

    pressable: {
        wrapper: {
            backgroundColor: colorVars.COLOR_GREEN_500,
            padding: 14,
            width: '100%',
            borderRadius: 24,
            marginTop: 8,
            alignItems: 'center',
            justifyContent: 'center',
        },

        text: {
            fontWeight: 'bold',
            fontSize: 16,
            color: colorVars.COLOR_TEXT_900
        }
    }
}

export default AddBox;