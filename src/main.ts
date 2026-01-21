import { createSSRApp } from "vue";
import App from "./App.vue";
import uniQuery from 'uni-query';

// #ifdef H5
import Zdebug from 'zdebug.js';
Zdebug();
// #endif

uni.staticSrc = "";

export function createApp() {
  const app = createSSRApp(App).use(uniQuery, {});
  return {
    app,
  };
}
