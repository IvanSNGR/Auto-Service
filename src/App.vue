<template>
  <div id="app">
    <header class="app-header">
      <div class="header-container">
        <h1 @click="$router.push('/')" class="logo">🚗 Автосервис "Гараж"</h1>
        <nav class="nav-menu">
          <router-link to="/" class="nav-link">📦 Склад запчастей</router-link>
          <router-link to="/orders" class="nav-link">📋 Заказ-наряды</router-link>
          <router-link to="/directories" class="nav-link">📚 Справочники</router-link>
        </nav>
      </div>
    </header>
    <main class="app-main">
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: #f0f2f5;
  color: #333;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.header-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-size: 28px;
  font-weight: 600;
  margin: 0;
  cursor: pointer;
  transition: transform 0.3s ease;
  user-select: none;
}

.logo:hover {
  transform: scale(1.05);
}

.logo:active {
  transform: scale(0.95);
}

.nav-menu {
  display: flex;
  gap: 15px;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 10px 20px;
  border-radius: 25px;
  font-weight: 500;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.1);
  border: none;
  cursor: pointer;
  display: inline-block;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
}

.nav-link.router-link-active,
.nav-link.router-link-exact-active {
  background: white !important;
  color: #667eea !important;
  box-shadow: 0 2px 8px rgba(0,0,0,0.15);
}

.app-main {
  flex: 1;
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
  width: 100%;
}
</style>


