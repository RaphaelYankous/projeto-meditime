import React from 'react';

import { useUser } from '../contexts/UserContext';
import Main from './Main';
import Auth from './Auth';

export default function Routes() {
  const { signed } = useUser();

  return <>{signed ? <Main /> : <Auth />}</>;
}
