import React from 'react';

import { useUser } from '../contexts/UserContext';
import Main from './Main';
import Auth from './Auth';
import ConfigPanico from '../pages/ConfigPanico';

export default function Routes() {
  const { user, signed } = useUser();
  if (!signed) {
    return <Auth />;
  }

  if (user.perfil === 'idoso' && !user.botaoPanico) {
    return <ConfigPanico route={{ params: {contexto: 'onboard'}}} />; 
  }
  return <Main />;
}
