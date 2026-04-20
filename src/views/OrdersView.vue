<template>
  <div class="orders-view">
    <div class="header-with-button">
      <h2>📋 Заказ-наряды</h2>
      <button @click="$router.push('/create-order')" class="btn-create">
        ➕ Создать заказ-наряд
      </button>
    </div>

    <div class="orders-list">
      <div v-for="order in store.orders" :key="order.id" class="order-card">
        <div class="order-header">
          <div>
            <h3>Заказ №{{ order.number }}</h3>
            <span class="order-date">{{ order.date }}</span>
            <span :class="['status', order.status === 'Выполнен' ? 'completed' : 'in-progress']">
              {{ order.status }}
            </span>
          </div>
          <div class="order-total">{{ order.totalCost }} ₽</div>
        </div>
        
        <div class="order-info">
          <div class="info-row">
            <span class="label">🚙 Автомобиль:</span>
            <span class="value">{{ order.car }}</span>
          </div>
          <div class="info-row">
            <span class="label">👤 Клиент:</span>
            <span class="value">{{ order.client }}</span>
          </div>
          <div class="info-row">
            <span class="label">📞 Телефон:</span>
            <span class="value">{{ order.phone || 'Не указан' }}</span>
          </div>
        </div>
        
        <div class="parts-section">
          <h4>🔧 Использованные запчасти:</h4>
          <div class="parts-list">
            <div v-for="(item, index) in order.parts" :key="index" class="part-item">
              <span class="part-name">{{ getPartName(item.partId) }}</span>
              <span class="part-details">{{ item.quantity }} шт. × {{ item.priceAtMoment }} ₽</span>
              <span class="part-sum">{{ item.quantity * item.priceAtMoment }} ₽</span>
            </div>
          </div>
        </div>

        <div class="order-actions">
          <button 
            v-if="order.status !== 'Выполнен'"
            @click="completeOrder(order.id)" 
            class="btn-complete"
          >
            ✅ Завершить заказ
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAutoserviceStore } from '../stores/counter'

const store = useAutoserviceStore()

function getPartName(partId) {
  const part = store.parts.find(p => p.id === partId)
  return part ? `${part.name} (${part.brand})` : 'Деталь удалена'
}

function completeOrder(orderId) {
  store.updateOrderStatus(orderId, 'Выполнен')
}
</script>

<style scoped>
.orders-view {
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.header-with-button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

h2 {
  margin: 0;
  color: #333;
  font-size: 28px;
}

.btn-create {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 14px 28px;
  font-size: 16px;
  font-weight: 600;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.btn-create:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.5);
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.order-card {
  background: white;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: transform 0.2s, box-shadow 0.2s;
  border: 1px solid #e8e8e8;
}

.order-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.12);
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  padding-bottom: 15px;
  border-bottom: 2px solid #f0f0f0;
}

.order-header h3 {
  color: #667eea;
  font-size: 20px;
  margin-bottom: 5px;
}

.order-date {
  color: #888;
  font-size: 14px;
  margin-right: 10px;
}

.status {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.status.completed {
  background: #d4edda;
  color: #155724;
}

.status.in-progress {
  background: #fff3cd;
  color: #856404;
}

.order-total {
  font-size: 24px;
  font-weight: bold;
  color: #42b883;
}

.order-info {
  margin-bottom: 20px;
}

.info-row {
  display: flex;
  margin-bottom: 10px;
  font-size: 16px;
}

.label {
  width: 120px;
  color: #666;
  font-weight: 500;
}

.value {
  color: #333;
  font-weight: 500;
}

.parts-section {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 20px;
}

.parts-section h4 {
  margin-bottom: 15px;
  color: #555;
  font-size: 16px;
}

.parts-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.part-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  background: white;
  border-radius: 6px;
  border-left: 3px solid #667eea;
}

.part-name {
  flex: 2;
  font-weight: 500;
  color: #333;
}

.part-details {
  flex: 1;
  text-align: center;
  color: #666;
}

.part-sum {
  flex: 1;
  text-align: right;
  font-weight: bold;
  color: #42b883;
}

.order-actions {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #dee2e6;
}

.btn-complete {
  background: #28a745;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-complete:hover {
  background: #218838;
  transform: translateY(-1px);
}
</style>