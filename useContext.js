import { Text, View, StyleSheet } from 'react-native';
import { createContext, useContext } from 'react';

const themes = {
  light: {
    backgroundColor: '#fff',
    color: '#000',
  },
  dark: {
    backgroundColor: '#000',
    color: '#fff',
  },
}

// export default function A() {
//   return <B theme={themes.light}/>
// }

// function B(props) {
//   const { theme } = props;

//   return <C theme={theme}/>
// }

// function C(props) {
//   const { theme } = props;

//   return (
//     <View style={[styles.container, { backgroundColor: theme.backgroundColor }]}>
//       <Text style={{ color: theme.color, fontSize: 30 }}>长乐未央</Text>
//     </View>
//   )
// }
// 创建一个 context 对象
const ThemeContext = createContext();

export default function A() {
  return (
    <ThemeContext.Provider value={themes.dark}>
      <B/>
    </ThemeContext.Provider>
  )
}

function B() {
  return <C/>
}

function C() {
  // 使用useContext，就能直接读取到A组件中传递过来的value了
  const theme = useContext(ThemeContext);

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundColor }]}>
      <Text style={{ color: theme.color, fontSize: 30 }}>长乐未央</Text>
    </View>
  )
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
