<template>
  <div class="welcome">
    <h1>欢迎来到 PetGalaxy-a7f2</h1>
    <p>这是一个专注于宠物业务的本地服务平台。</p>
    <div v-if="data" class="api-data">
      <h2>后台连接状态:</h2>
      <p>服务已就绪</p>
    </div>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  name: 'HelloWorld',
  data() {
    return {
      data: null
    };
  },
  mounted() {
    axios.get('http://127.0.0.1:8000/api/person/profile/')
      .then(response => {
        this.data = response.data;
      })
      .catch(error => {
        console.log("后台连接待启动...");
      });
  }
}
</script>

<style scoped>
.welcome {
  text-align: center;
  margin-top: 60px;
}
.api-data {
  margin-top: 20px;
  color: #42b983;
}
</style>
