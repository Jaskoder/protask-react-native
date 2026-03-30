import { TextInput } from "react-native";
import { colorVars } from "../styles";

function SearchBar({searchTerm, setSearchTerm}) {

    return (
        <TextInput
            value={searchTerm}
            placeholder="Enter to search"
            style={style}
            onChangeText={setSearchTerm}
        ></TextInput>
    )
}

const style = {
    backgroundColor: colorVars.COLOR_GREEN_150,
    width : 320,
    height : 56,
    borderRadius : 32,
    padding : 16,
    color : colorVars.COLOR_TEXT_300,
    outline : 'none',
    fontSize : 16
}

export default SearchBar