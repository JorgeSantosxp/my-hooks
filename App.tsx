import { useRef, useReducer } from 'react';
import { StyleSheet, View, Button, TextInput } from 'react-native';


const ActionsTypes = {
  RESET: 'reset',
  WRITE: 'write',
}


const reducer = (state: any, action: any) => {
  switch (action.type) {
    case ActionsTypes.RESET:
      state.textInputRef.current.focus();
      state.textInputRef.current.setNativeProps({text: 'resetado'});
    return state;

    case ActionsTypes.WRITE:
      state.textInputRef.current.setNativeProps({text: 'Jorge'});
    return state;

    default:
      return state;

  }
}


export default function App() {
  const initialState = {
    textInputRef: useRef<TextInput>(null),   
  }  

  const [ state, dispatch ] = useReducer(reducer, initialState); 


    return (<View>
      <TextInput
        ref={state.textInputRef}
        style={{height: 40,
         borderColor: 'gray', 
         color: 'blue', 
         borderWidth: 1, 
         marginBottom: 10,
         marginTop: 20,
         padding: 10}} 
      >
      </TextInput>
      <Button title='Resetar' onPress={() => dispatch({type: ActionsTypes.RESET})}/>
      <Button title='Escrever' onPress={() => dispatch({type: ActionsTypes.WRITE})}/>
    </View> 
    );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  textLabel: {
    fontSize: 20,
    color: 'blue',
  },

  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    margin: 30,

  }
});
