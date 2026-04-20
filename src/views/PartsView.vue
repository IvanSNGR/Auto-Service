<template>
  <div class="parts-view">
    <h2>📦 Склад запчастей</h2>
    
    <div class="form-container">
      <h3>➕ Добавить новую запчасть</h3>
      <div class="form-grid">
        <input v-model="newPart.name" placeholder="Наименование" class="form-input" />
        <input v-model="newPart.article" placeholder="Артикул" class="form-input" />
        <input v-model="newPart.brand" placeholder="Бренд" class="form-input" />
        <input v-model.number="newPart.purchasePrice" placeholder="Цена закуп." type="number" class="form-input" />
        <input v-model.number="newPart.retailPrice" placeholder="Цена розн." type="number" class="form-input" />
        
        <select v-model="newPart.categoryId" class="form-input">
          <option disabled value="">Выберите категорию</option>
          <option v-for="cat in store.categories" :key="cat.id" :value="cat.id">
            {{ cat.name }}
          </option>
        </select>

        <select v-model="newPart.supplierId" class="form-input">
          <option disabled value="">Выберите поставщика</option>
          <option v-for="sup in store.suppliers" :key="sup.id" :value="sup.id">
            {{ sup.name }}
          </option>
        </select>

        <select v-model="newPart.storageId" class="form-input">
          <option disabled value="">Место хранения</option>
          <option v-for="loc in store.storageLocations" :key="loc.id" :value="loc.id">
            Зона {{ loc.zone }}, Ст. {{ loc.rack }}, Пол. {{ loc.shelf }}
          </option>
        </select>

        <button @click="addPart" class="btn-primary">Добавить</button>
      </div>
    </div>

    <div class="filters">
      <h3>🔍 Фильтр по категориям:</h3>
      <div class="filter-buttons">
        <button 
          @click="selectedCategory = null" 
          :class="['filter-btn', { active: selectedCategory === null }]"
        >
          Все запчасти
        </button>
        <button 
          v-for="cat in store.categories" 
          :key="cat.id"
          @click="selectedCategory = cat.id"
          :class="['filter-btn', { active: selectedCategory === cat.id }]"
        >
          {{ cat.name }}
        </button>
      </div>
    </div>

    <div class="table-container">
      <table class="parts-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Наименование</th>
            <th>Артикул</th>
            <th>Бренд</th>
            <th>Категория</th>
            <th>Закуп. цена</th>
            <th>Розн. цена</th>
            <th>Поставщик</th>
            <th>Место хранения</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="part in filteredParts" :key="part.id">
            <td>{{ part.id }}</td>
            <td>{{ part.name }}</td>
            <td>{{ part.article }}</td>
            <td>{{ part.brand }}</td>
            <td>{{ store.getCategoryName(part.categoryId) }}</td>
            <td>{{ part.purchasePrice }} ₽</td>
            <td>{{ part.retailPrice }} ₽</td>
            <td>{{ store.getSupplierName(part.supplierId) }}</td>
            <td>{{ store.getStorageLocationString(part.storageId) }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAutoserviceStore } from '../stores/counter'

const store = useAutoserviceStore()
const selectedCategory = ref(null)

const newPart = ref({
  name: '',
  article: '',
  brand: '',
  purchasePrice: 0,
  retailPrice: 0,
  categoryId: '',
  supplierId: '',
  storageId: ''
})

const filteredParts = computed(() => {
  if (!selectedCategory.value) return store.parts
  return store.parts.filter(p => p.categoryId === selectedCategory.value)
})

function addPart() {
  if (!newPart.value.name || !newPart.value.categoryId) {
    alert('Заполните наименование и категорию')
    return
  }
  store.addPart({ ...newPart.value })
  newPart.value = { 
    name: '', article: '', brand: '', 
    purchasePrice: 0, retailPrice: 0, 
    categoryId: '', supplierId: '', storageId: '' 
  }
}
</script>

<style scoped>
.parts-view {
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

h2 {
  margin-bottom: 25px;
  color: #333;
  font-size: 28px;
}

h3 {
  margin-bottom: 15px;
  color: #555;
  font-size: 18px;
}

.form-container {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 30px;
  border: 1px solid #dee2e6;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.form-input {
  padding: 10px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-size: 14px;
  width: 100%;
}

.btn-primary {
  background: #42b883;
  color: white;
  border: none;
  padding: 10px;
  cursor: pointer;
  border-radius: 4px;
  font-weight: bold;
  grid-column: span 1;
}

.btn-primary:hover {
  background: #35a372;
}

.filters {
  margin-bottom: 25px;
}

.filter-buttons {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-top: 10px;
}

.filter-btn {
  padding: 8px 16px;
  background: #e9ecef;
  border: 1px solid #dee2e6;
  cursor: pointer;
  border-radius: 20px;
  transition: all 0.3s;
}

.filter-btn:hover {
  background: #dee2e6;
}

.filter-btn.active {
  background: #42b883;
  color: white;
  border-color: #42b883;
}

.table-container {
  overflow-x: auto;
}

.parts-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  min-width: 1200px;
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

.parts-table tr:hover {
  background: #f8f9fa;
}
</style>