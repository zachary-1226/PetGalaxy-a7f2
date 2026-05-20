import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; 
import store from './store/store'; 
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';

console.log("Zachary 的本地服务已启动，一切正常...");

const app = createApp(App);
app.use(store);   
app.use(router);  
app.use(ElementPlus); 

app.mount("#app"); 
