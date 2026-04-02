import { registerRootComponent } from 'expo';

import App from '../meditime/src/etapa-2/kelven/relatorio';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
