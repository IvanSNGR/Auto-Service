<template>
  <div class="directories-view">
    <h2>📚 Справочники</h2>
    
    <div class="directories-grid">
      <!-- Категории -->
      <div class="directory-card">
        <div class="card-header">
          <span class="icon">🏷️</span>
          <h3>Категории запчастей</h3>
        </div>
        <div class="card-content">
          <ul class="directory-list">
            <li v-for="cat in store.categories" :key="cat.id" class="list-item">
              <div>
                <strong>{{ cat.name }}</strong>
                <p class="description">{{ cat.description }}</p>
              </div>
            </li>
          </ul>
          <div class="add-form">
            <input 
              v-model="newCategory.name" 
              placeholder="Название категории" 
              class="form-input"
            />
            <input 
              v-model="newCategory.description" 
              placeholder="Описание" 
              class="form-input"
            />
            <button @click="addCategory" class="btn-add">➕ Добавить</button>
          </div>
        </div>
      </div>

      <!-- Поставщики -->
      <div class="directory-card">
        <div class="card-header">
          <span class="icon">🚚</span>
          <h3>Поставщики</h3>
        </div>
        <div class="card-content">
          <ul class="directory-list">
            <li v-for="sup in store.suppliers" :key="sup.id" class="list-item">
              <div>
                <strong>{{ sup.name }}</strong>
                <p class="description">{{ sup.contact }}</p>
                <p class="description">{{ sup.email }}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <!-- Места хранения -->
      <div class="directory-card">
        <div class="card-header">
          <span class="icon">📦</span>
          <h3>Места хранения</h3>
        </div>
        <div class="card-content">
          <ul class="directory-list">
            <li v-for="loc in store.storageLocations" :key="loc.id" class="list-item">
              <div class="storage-info">
                <span class="storage-zone">Зона {{ loc.zone }}</span>
                <span class="storage-details">
                  Стеллаж {{ loc.rack }}
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <!-- Статья о Chery Tiggo 7 Pro Max -->
      <div class="directory-card article-card">
        <div class="card-header article-header">
          <span class="icon">🚘</span>
          <h3>Chery Tiggo 7 Pro Max</h3>
        </div>
        <div class="card-content article-content">
          <div class="article-image">
            <div class="car-placeholder">
              <span style="font-size: 48px;">🚗</span>
              <p>Chery Tiggo 7 Pro Max</p>
            </div>
          </div>
          
          <div class="article-section">
            <h4>Общая информация</h4>
            <p><strong>Chery Tiggo 7 Pro Max</strong> — это обновлённая версия популярного кроссовера Tiggo 7 Pro, представленная на российском рынке в 2023 году. Автомобиль получил ряд значительных улучшений в дизайне, техническом оснащении и комфорте.</p>
          </div>

          <div class="article-section">
            <h4>Технические характеристики</h4>
            <ul class="specs-list">
              <li><strong>Двигатель:</strong> 1.6 TGDI, бензиновый, турбированный</li>
              <li><strong>Мощность:</strong> 150 л.с. (110 кВт) при 5500 об/мин</li>
              <li><strong>Крутящий момент:</strong> 275 Н·м при 2000-3800 об/мин</li>
              <li><strong>Коробка передач:</strong> 7-ступенчатая роботизированная DCT</li>
              <li><strong>Привод:</strong> Передний</li>
              <li><strong>Разгон 0-100 км/ч:</strong> 9.8 секунд</li>
              <li><strong>Максимальная скорость:</strong> 195 км/ч</li>
              <li><strong>Расход топлива (смешанный):</strong> 7.5 л/100 км</li>
            </ul>
          </div>

          <div class="article-section">
            <h4>Размеры и вместимость</h4>
            <ul class="specs-list">
              <li><strong>Длина:</strong> 4513 мм</li>
              <li><strong>Ширина:</strong> 1862 мм</li>
              <li><strong>Высота:</strong> 1696 мм</li>
              <li><strong>Колёсная база:</strong> 2670 мм</li>
              <li><strong>Дорожный просвет:</strong> 190 мм</li>
              <li><strong>Объём багажника:</strong> 475 л (1500 л со сложенными сиденьями)</li>
              <li><strong>Топливный бак:</strong> 51 л</li>
            </ul>
          </div>

          <div class="article-section">
            <h4>Комплектации и цены (2024)</h4>
            <ul class="specs-list">
              <li><strong>Active:</strong> от 2 519 900 ₽</li>
              <li><strong>Prime:</strong> от 2 719 900 ₽</li>
              <li><strong>Ultra:</strong> от 2 919 900 ₽</li>
            </ul>
          </div>

          <div class="article-section">
            <h4>Основные особенности</h4>
            <ul class="features-list">
              <li>✓ Полностью светодиодная оптика</li>
              <li>✓ Панорамная крыша с люком</li>
              <li>✓ Два экрана 12.3" (приборная панель и мультимедиа)</li>
              <li>✓ Беспроводная зарядка для смартфона</li>
              <li>✓ Система кругового обзора 360°</li>
              <li>✓ Адаптивный круиз-контроль</li>
              <li>✓ Системы активной безопасности (ADAS)</li>
              <li>✓ Электропривод двери багажника</li>
              <li>✓ Подогрев всех сидений и руля</li>
              <li>✓ Атмосферная подсветка салона</li>
            </ul>
          </div>

          <div class="article-section">
            <h4>Популярные запчасти для ТО</h4>
            <ul class="specs-list">
              <li><strong>Моторное масло:</strong> 5W-30 (4.5 л)</li>
              <li><strong>Масляный фильтр:</strong> 481H-1012010</li>
              <li><strong>Воздушный фильтр:</strong> T15-1109111</li>
              <li><strong>Салонный фильтр:</strong> T15-8107010</li>
              <li><strong>Тормозные колодки передние:</strong> T15-3501080</li>
              <li><strong>Тормозные колодки задние:</strong> T15-3502080</li>
              <li><strong>Свечи зажигания:</strong> E4G16-3707110</li>
              <li><strong>Ремень ГРМ:</strong> E4G16-1021021</li>
            </ul>
          </div>

          <div class="article-section">
            <h4>Регламент технического обслуживания</h4>
            <ul class="specs-list">
              <li><strong>ТО-1 (10 000 км):</strong> замена масла и фильтров</li>
              <li><strong>ТО-2 (20 000 км):</strong> + замена салонного фильтра</li>
              <li><strong>ТО-3 (30 000 км):</strong> + замена воздушного фильтра</li>
              <li><strong>ТО-4 (40 000 км):</strong> + замена тормозной жидкости</li>
              <li><strong>ТО-5 (50 000 км):</strong> + замена свечей зажигания</li>
              <li><strong>ТО-6 (60 000 км):</strong> + замена масла в АКПП</li>
            </ul>
          </div>

          <div class="article-footer">
            <p><em>Информация актуальна на 2024 год. Для точной информации обращайтесь к официальным дилерам Chery.</em></p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAutoserviceStore } from '../stores/counter'

const store = useAutoserviceStore()
const newCategory = ref({ name: '', description: '' })

function addCategory() {
  if (newCategory.value.name) {
    store.addCategory({ ...newCategory.value })
    newCategory.value = { name: '', description: '' }
  }
}
</script>

<style scoped>
.directories-view {
  padding: 20px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

h2 {
  margin-bottom: 30px;
  color: #333;
  font-size: 28px;
}

.directories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 25px;
}

.directory-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  border: 1px solid #e8e8e8;
  overflow: hidden;
  transition: transform 0.2s, box-shadow 0.2s;
  height: fit-content;
}

.article-card {
  grid-column: span 2;
}

.directory-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.12);
}

.card-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
  color: white;
  display: flex;
  align-items: center;
  gap: 10px;
}

.article-header {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}

.icon {
  font-size: 24px;
}

.card-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
}

.card-content {
  padding: 20px;
  max-height: 600px;
  overflow-y: auto;
}

.article-content {
  max-height: 800px;
}

.directory-list {
  list-style: none;
  margin-bottom: 20px;
}

.list-item {
  padding: 12px;
  border-bottom: 1px solid #f0f0f0;
}

.list-item:last-child {
  border-bottom: none;
}

.list-item strong {
  color: #333;
  font-size: 16px;
  display: block;
  margin-bottom: 4px;
}

.description {
  color: #666;
  font-size: 14px;
  margin: 0;
}

.storage-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.storage-zone {
  font-weight: bold;
  color: #667eea;
  font-size: 16px;
}

.storage-details {
  color: #666;
  font-size: 14px;
}

.add-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 2px solid #f0f0f0;
}

.form-input {
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
}

.btn-add {
  background: #42b883;
  color: white;
  border: none;
  padding: 10px;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-add:hover {
  background: #35a372;
  transform: translateY(-1px);
}

/* Стили для статьи */
.article-image {
  margin-bottom: 20px;
}

.car-placeholder {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  padding: 30px;
  text-align: center;
  color: white;
}

.car-placeholder p {
  margin-top: 10px;
  font-size: 18px;
  font-weight: 600;
}

.article-section {
  margin-bottom: 25px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e8e8e8;
}

.article-section:last-child {
  border-bottom: none;
}

.article-section h4 {
  color: #333;
  font-size: 18px;
  margin-bottom: 15px;
  font-weight: 600;
}

.article-section p {
  color: #555;
  line-height: 1.6;
  margin-bottom: 10px;
}

.specs-list,
.features-list {
  list-style: none;
  padding: 0;
}

.specs-list li {
  padding: 8px 0;
  color: #555;
  border-bottom: 1px solid #f0f0f0;
}

.specs-list li:last-child {
  border-bottom: none;
}

.specs-list li strong {
  color: #667eea;
  margin-right: 10px;
}

.features-list li {
  padding: 6px 0;
  color: #555;
}

.article-footer {
  margin-top: 20px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  text-align: center;
}

.article-footer p {
  margin: 0;
  color: #888;
}

/* Адаптивность */
@media (max-width: 768px) {
  .article-card {
    grid-column: span 1;
  }
  
  .directories-grid {
    grid-template-columns: 1fr;
  }
}
</style>