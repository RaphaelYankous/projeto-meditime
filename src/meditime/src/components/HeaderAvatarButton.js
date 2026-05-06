import { StyleSheet, View, Image } from 'react-native';
import React from 'react';

export default function HeaderAvatarButton({ profileImage }) {
  return (
    <View style={styles.avatarContainer}>
      <Image
        source={
          profileImage
            ? { uri: profileImage }
            : {
                uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCWvpApNX3Igd2v9pnL-QTRxs4X8n4Ri3wtS9RdC6xVh_G0Cfv79jUXd2PXSMJ62Er0Q-NMXnadblakIABxGsxxpxJLloOyMgb0RYOFhb4t4QVNsOAB4VRavkRmY_FrEd9mYzIGOih3UM3unLp_PXvxN6jZOHW9DMF9r5-0-cQxsaLr1eEFf4nXt5Ic7DxAOqldzVVdu3GHbd6Lp__7gAouWiXeZXxA0bHPMW2btXsakfpwKPqZWHizsnqSR488-05thClT4Z80Oc0',
              }
        }
        style={styles.avatarImage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ebeef4',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
});
