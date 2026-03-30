import { useState, useMemo, createContext, useContext, useEffect } from "react";
import { View, Text, Pressable } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

import Header from "./components/Header";
import DashBoard from "./components/Dashboard";
import SearchBar from "./components/SearchBar";
import AddButton from "./components/AddButton";
import FilterBox from "./components/FilterBox";
import AddBox from "./components/AddBox";
import List from "./components/List";
import EditBox from "./components/EditBox";

import TaskManager from "./components/utils/manager";

import { style } from "./styles";
import Overlay from "./components/Overlay";

function App() {

    const [filterCriteria, setFilterCriteria] = useState("all");
    const [inEdit, setInEdit] = useState({});
    const [isAddBoxActive, setIsAddBoxActive] = useState(false);
    const [isEditBoxActive, setIsEditBoxActive] = useState(false);
    const [isSettingBoxActive, setIsSettingBoxActive] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [tasks, setTasks] = useState([]);

    const fetchTasks = async () => setTasks(await TaskManager.fetchTasks());

    useEffect(() => { fetchTasks() }, []);


    return (
        <View style={style.mainView}>
            <Header></Header>
            <DashBoard></DashBoard>
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm}></SearchBar>
            <FilterBox></FilterBox>
            <List
                tasks={tasks}
                setInEdit={setInEdit}
                setIsEditBoxActive={setIsEditBoxActive}
            ></List>
            {isAddBoxActive && (
                <AddBox
                    setTasks={setTasks}
                    setIsAddBoxActive={setIsAddBoxActive}>
                </AddBox>
            )}
            {isEditBoxActive && (
                <EditBox
                    inEdit={inEdit}
                    setInEdit={setInEdit}
                    setTasks={setTasks}
                    setIsEditBoxActive={setIsEditBoxActive}
                >
                </EditBox>
            )}
            {isEditBoxActive && (
                <Overlay
                    isAddBoxActive={isAddBoxActive}
                    isEditBoxActive={isEditBoxActive}
                    setIsAddBoxActive={setIsAddBoxActive}
                    setIsEditBoxActive={setIsEditBoxActive}
                >
                </Overlay>
            )}
            <AddButton onPress={() => setIsAddBoxActive(!isAddBoxActive)}></AddButton>
        </View>
    )
}

export default App;