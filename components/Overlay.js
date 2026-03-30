import { View } from "react-native";
import { colorVars } from "../styles";

function Overlay({isAddBoxActive, isEditBoxActive, setIsAddBoxActive, setIsEditBoxActive }) {

    const removeFromView = () => {
        if (isAddBoxActive) setIsAddBoxActive(false);
        if (isEditBoxActive) setIsEditBoxActive(false);
    }
    return (
        <View onTouchStart={removeFromView} style={style}></View>
    )
}

const style = {
    position: 'fixed',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    opacity: '0.5',
    backgroundColor: colorVars.COLOR_GREEN_150,
    zIndex: 9998
}

export default Overlay;