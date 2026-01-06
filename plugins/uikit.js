import Vue from 'vue'
import UIKIT from 'uikit'

import Vuikit from 'vuikit'
import VuikitIcons from '@vuikit/icons'

Vue.use(Vuikit)
Vue.use(VuikitIcons)
UIKIT.container = '#__nuxt'

Vue.prototype.$uikit = UIKIT
