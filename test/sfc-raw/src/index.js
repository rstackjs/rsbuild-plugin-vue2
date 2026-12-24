import Vue from 'vue';
import App from './App.vue';
import raw from './App.vue?raw';

window.raw = raw;

new Vue({
  el: '#root',
  render: (h) => h(App),
});
