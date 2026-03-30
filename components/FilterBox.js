import { View, Text, Pressable } from "react-native";
import { colorVars } from "../styles";

function FilterButton() {
    return (
        <Pressable style={style.filterButton.pressable}>
            <Text style={style.filterButton.text}>filter</Text>
        </Pressable>
    )
}

function FilterBox() {
    return (
        <View style={style.view}>
            <Text style={style.text}>Filter :</Text>
            <FilterButton></FilterButton>
            <FilterButton></FilterButton>
            <FilterButton></FilterButton>
        </View>
    )
}

const style = {
    
    view : {
        width : '100%',
        padding : 8,
        flexDirection : 'row',
        alignItems : 'center',
        justifyContent : 'center',
        gap : 10,
        backgroundColor : colorVars.COLOR_GREEN_100,
        borderRadius : 8,
    },
    text : {
        color : colorVars.COLOR_TEXT_700
    },
    filterButton : {
        pressable : {
            backgroundColor : colorVars.COLOR_GREEN_150,
            padding : 12,
            width : 100,
            borderRadius : 24,
            alignItems : 'center',
            justifyContent : 'center'
        },

        text : {
            color : colorVars.COLOR_TEXT_300
        }
    }
}

export default FilterBox