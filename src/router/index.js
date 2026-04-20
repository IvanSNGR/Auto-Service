import { createRouter, createWebHistory } from 'vue-router'
import PartsView from '../views/PartsView.vue'
import OrdersView from '../views/OrdersView.vue'
import DirectoriesView from '../views/DirectoriesView.vue'
import CreateOrderView from '../views/CreateOrderView.vue'

const routes = [
  {
    path: '/',
    name: 'parts',
    component: PartsView
  },
  {
    path: '/orders',
    name: 'orders',
    component: OrdersView
  },
  {
    path: '/create-order',
    name: 'create-order',
    component: CreateOrderView
  },
  {
    path: '/directories',
    name: 'directories',
    component: DirectoriesView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router