import registerRootComponent from 'expo/build/launch/registerRootComponent';

import Web from './Web';

const profileName = process.env.PROFILE_NAME;

if (!profileName) {
    registerRootComponent(Web);
}

// if (profileName === 'phone') {
//
// } else if (profileName === 'mini') {
//
// } else {
//     registerRootComponent(Web);
// }
