<template>
  <div class="create-order-view">
    <div class="header-with-back">
      <button @click="$router.push('/orders')" class="btn-back">← Назад к заказам</button>
      <h2>📝 Создание заказ-наряда</h2>
    </div>

    <div class="order-form">
      <!-- Информация о клиенте и автомобиле -->
      <div class="form-section">
        <h3>👤 Информация о клиенте</h3>
        <div class="form-row">
          <div class="form-group">
            <label>ФИО клиента *</label>
            <input v-model="order.client" type="text" placeholder="Иванов Иван Иванович" />
          </div>
          <div class="form-group">
            <label>Телефон *</label>
            <input v-model="order.phone" type="tel" placeholder="+7 (999) 123-45-67" />
          </div>
        </div>
        
        <h3>🚗 Информация об автомобиле</h3>
        <div class="form-row">
          <div class="form-group full-width">
            <label>Автомобиль *</label>
            <input v-model="order.car" type="text" placeholder="Toyota Camry, А777АА 77" />
          </div>
        </div>
      </div>

      <!-- Выбор запчастей -->
      <div class="form-section">
        <h3>🔧 Выбор запчастей</h3>
        
        <div class="add-part-form">
          <select v-model="selectedPartId" class="part-select">
            <option value="">Выберите запчасть</option>
            <option v-for="part in availableParts" :key="part.id" :value="part.id">
              {{ part.name }} ({{ part.brand }}) - {{ part.retailPrice }} ₽
            </option>
          </select>
          
          <input v-model.number="quantity" type="number" min="1" placeholder="Кол-во" class="quantity-input" />
          
          <button @click="addPartToOrder" class="btn-add-part">➕ Добавить</button>
        </div>

        <!-- Таблица добавленных запчастей -->
        <div v-if="orderParts.length > 0" class="parts-table-container">
          <table class="parts-table">
            <thead>
              <tr>
                <th>Наименование</th>
                <th>Бренд</th>
                <th>Цена (розн.)</th>
                <th>Количество</th>
                <th>Сумма</th>
                <th>Действие</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(item, index) in orderParts" :key="index">
                <td>{{ item.part.name }}</td>
                <td>{{ item.part.brand }}</td>
                <td>{{ item.part.retailPrice }} ₽</td>
                <td>
                  <input 
                    v-model.number="item.quantity" 
                    type="number" 
                    min="1" 
                    class="quantity-edit"
                    @change="recalculateTotal"
                  />
                </td>
                <td>{{ item.quantity * item.part.retailPrice }} ₽</td>
                <td>
                  <button @click="removePart(index)" class="btn-remove">❌</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Итого -->
        <div v-if="orderParts.length > 0" class="total-section">
          <div class="total-row">
            <span>Общая стоимость:</span>
            <strong>{{ totalCost }} ₽</strong>
          </div>
        </div>
      </div>

      <!-- Кнопки действий -->
      <div class="form-actions">
        <button @click="createOrder" class="btn-primary">✅ Создать заказ-наряд</button>
        <button @click="$router.push('/orders')" class="btn-secondary">❌ Отмена</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAutoserviceStore } from '../stores/counter'

const router = useRouter()
const store = useAutoserviceStore()

const order = ref({
  client: '',
  phone: '',
  car: ''
})

const selectedPartId = ref('')
const quantity = ref(1)
const orderParts = ref([])

const availableParts = computed(() => store.parts)

const totalCost = computed(() => {
  return orderParts.value.reduce((sum, item) => {
    return sum + (item.quantity * item.part.retailPrice)
  }, 0)
})

function addPartToOrder() {
  if (!selectedPartId.value || quantity.value < 1) {
    alert('Выберите запчасть и укажите количество')
    return
  }

  const part = store.getPartById(selectedPartId.value)
  const existingPart = orderParts.value.find(p => p.part.id === part.id)

  if (existingPart) {
    existingPart.quantity += quantity.value
  } else {
    orderParts.value.push({
      part: part,
      quantity: quantity.value
    })
  }

  selectedPartId.value = ''
  quantity.value = 1
}

function removePart(index) {
  orderParts.value.splice(index, 1)
}

function recalculateTotal() {
  // Автоматически пересчитывается через computed
}

function createOrder() {
  if (!order.value.client || !order.value.phone || !order.value.car) {
    alert('Заполните все обязательные поля')
    return
  }

  if (orderParts.value.length === 0) {
    alert('Добавьте хотя бы одну запчасть')
    return
  }

  const newOrder = {
    ...order.value,
    totalCost: totalCost.value,
    parts: orderParts.value.map(item => ({
      partId: item.part.id,
      quantity: item.quantity,
      priceAtMoment: item.part.retailPrice
    }))
  }

  store.addOrder(newOrder)
  alert('Заказ-наряд успешно создан!')
  router.push('/orders')
}
</script>

<style scoped>
.create-order-view {
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.header-with-back {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
}

.btn-back {
  background: #6c757d;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s;
}

.btn-back:hover {
  background: #5a6268;
  transform: translateX(-2px);
}

h2 {
  margin: 0;
  color: #333;
  font-size: 28px;
}

h3 {
  margin: 20px 0 15px 0;
  color: #555;
  font-size: 20px;
}

.order-form {
  max-width: 1200px;
}

.form-section {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  border: 1px solid #dee2e6;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-bottom: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.form-group label {
  margin-bottom: 5px;
  color: #555;
  font-weight: 500;
}

.form-group input {
  padding: 10px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 14px;
}

.add-part-form {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.part-select {
  flex: 2;
  padding: 10px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 14px;
}

.quantity-input {
  width: 100px;
  padding: 10px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 14px;
}

.btn-add-part {
  background: #42b883;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: all 0.3s;
}

.btn-add-part:hover {
  background: #35a372;
}

.parts-table-container {
  overflow-x: auto;
  margin-top: 20px;
}

.parts-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
}

.parts-table th,
.parts-table td {
  border: 1px solid #dee2e6;
  padding: 12px;
  text-align: left;
}

.parts-table th {
  background-color: #f8f9fa;
  font-weight: bold;
  color: #555;
}

.quantity-edit {
  width: 70px;
  padding: 5px;
  border: 1px solid #ced4da;
  border-radius: 4px;
}

.btn-remove {
  background: #dc3545;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-remove:hover {
  background: #c82333;
}

.total-section {
  margin-top: 20px;
  padding: 15px;
  background: white;
  border-radius: 4px;
  border: 1px solid #dee2e6;
}

.total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 18px;
}

.total-row strong {
  color: #42b883;
  font-size: 24px;
}

.form-actions {
  display: flex;
  gap: 15px;
  margin-top: 30px;
}

.btn-primary {
  background: #42b883;
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary:hover {
  background: #35a372;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(66, 184, 131, 0.4);
}

.btn-secondary {
  background: #6c757d;
  color: white;
  border: none;
  padding: 12px 30px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-secondary:hover {
  background: #5a6268;
  transform: translateY(-2px);
}
</style>