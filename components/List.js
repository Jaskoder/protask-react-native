import { ScrollView } from "react-native";

import TaskList from "./TaskList";

export function List({ tasks, setInEdit, setIsEditBoxActive }) {

    const handleTouchStart = (task) => {

        setInEdit(task);
        setIsEditBoxActive(true);

    }
    return (
        <ScrollView style={style}>
            {tasks.map((task, i) => {
                return (
                    <TaskList
                        isFirst={i === 0}
                        isLast={i === tasks.length - 1}
                        key={i}
                        task={Object.assign(task, { i: i + 1 })}
                        onTouchStart={() => handleTouchStart(task)}
                    ></TaskList>
                )
            })}
        </ScrollView>
    )
}

const style = {

    width: '100%',
    height: 400,
}
export default List;