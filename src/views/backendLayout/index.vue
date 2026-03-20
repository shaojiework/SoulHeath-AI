<script setup>
import SidebarItem from './components/SidebarItem.vue'
import NavbarItem from './components/NavbarItem.vue'
</script>
<template>
  <div class="backend-layout">
    <el-container class="main-container">
      <SidebarItem />
      <el-container>
        <el-header class="header-container">
          <NavbarItem />
        </el-header>
        <el-main>
          <router-view class="content-container" />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>
<style scoped lang="scss">
.backend-layout {
  height: 100%;
  .header-container {
    height: 74px !important;
  }
  .main-container {
    height: 100%;
    .content-container {
      padding: 20px;
      background: #fff;
      min-height: calc(100% - 74px);
    }
  }
}
</style>
