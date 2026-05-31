import React, { useCallback, useEffect, useRef } from 'react';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import * as Notifications from 'expo-notifications';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PaperProvider } from 'react-native-paper';

import UserProvider from './src/contexts/UserContext';
import Routes from './src/navigations/Routes';
import { SinaisProvider } from './src/navigations/SinaisContext';
import {
  abrirTelaDaNotificacao,
  configurarNotificacoes,
} from './src/services/notificacoes.service';

const navigationRef = createNavigationContainerRef();

export default function App() {
  const notificacaoPendenteRef = useRef(null);

  const processarNotificacao = useCallback((response) => {
    if (!response) return;

    const abriuTela = abrirTelaDaNotificacao(response, navigationRef);

    if (!abriuTela) {
      notificacaoPendenteRef.current = response;
    }
  }, []);

  useEffect(() => {
    configurarNotificacoes();

    const subscription = Notifications.addNotificationResponseReceivedListener(
      processarNotificacao,
    );

    Notifications.getLastNotificationResponseAsync().then((response) => {
      if (response) {
        processarNotificacao(response);
      }
    });

    return () => subscription.remove();
  }, [processarNotificacao]);

  return (
    <UserProvider>
      <SinaisProvider>
        <SafeAreaProvider>
          <PaperProvider>
            <NavigationContainer
              ref={navigationRef}
              onReady={() => {
                if (notificacaoPendenteRef.current) {
                  abrirTelaDaNotificacao(notificacaoPendenteRef.current, navigationRef);
                  notificacaoPendenteRef.current = null;
                }
              }}
            >
              <StatusBar barStyle="dark-content" />
              <Routes />
            </NavigationContainer>
          </PaperProvider>
        </SafeAreaProvider>
      </SinaisProvider>
    </UserProvider>
  );
}
