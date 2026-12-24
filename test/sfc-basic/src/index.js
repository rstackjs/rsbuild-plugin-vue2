import Vue from 'vue';
import A from './A.vue';
import raw from './A.vue?raw';

window.raw = raw;

new Vue({
  el: '#root',
  render: (h) => h(A),
});
