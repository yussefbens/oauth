import { Image } from 'expo-image';
import { Button, StyleSheet, Text } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import * as AuthSession from "expo-auth-session";
import { useState } from 'react';

export default function HomeScreen() {

  const discovery = AuthSession.useAutoDiscovery("https://openid.test.heytelecom.be");
  const [accessToken, setAccessToken] = useState("");

  const [request, response, promptAsync] = AuthSession.useAuthRequest(
    {
      clientId: "WToz9XJ8JPyxqw6TP2k1",
      redirectUri: "be.heytelecom.myhey.ios.bat://",
      scopes: ["ecare"],
      responseType: "code",
      extraParams: {
        channel: "app",
        ui_locales: "fr"
      }
    },
    discovery
  );

  async function login() {
    try {
      const result = await promptAsync();
      if (result.type === "success") {
        setAccessToken(result.params.code);
      }
    } catch (err) {
      console.log('error', err)
    }
  }
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <Button title='Login with OpenId' onPress={login}/>
      <Text>Access Token: {accessToken}</Text>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
