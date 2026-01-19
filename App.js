import React, { useState } from "react";
import { StyleSheet, View } from 'react-native';

import { UsernameContext, TokenContext } from './Context/Context'
import Navigation from './Navigation/Navigation';

export default function App() {


  const [username, setUsername] = useState("")
  const [token, setToken] = useState(null);


  return (
    <TokenContext.Provider value={[token, setToken]}>

      <UsernameContext.Provider value={[username, setUsername]}>
        <View style={styles.container}>
          <Navigation />
        </View>
      </UsernameContext.Provider>

    </TokenContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#cec4c4ff',
  },
});
