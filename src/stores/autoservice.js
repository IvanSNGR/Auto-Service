import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAutoserviceStore = defineStore('autoservice', () => {
  // --- Сущность 1: Категории запчастей ---
  const categories = ref([
    { id: 1, name: 'Тормозная система', description: 'Колодки, диски, суппорты' },
    { id: 2, name: 'Кузов', description: 'Бамперы, фары, зеркала' },
    { id: 3, name: 'Двигатель', description: 'Ремни, свечи, фильтры' }
  ])

  // --- Сущность 3: Поставщики ---
  const suppliers = ref([
    { id: 1, name: 'ООО "АвтоДеталь"', contact: '+7 (900) 111-22-33' },
    { id: 2, name: 'ИП Петров А.С.', contact: 'petrov@parts.ru' }
  ])

  // --- Сущность 4: Места хранения ---
  const storageLocations = ref([
    { id: 1, zone: 'A', rack: 1, shelf: 2 },
    { id: 2, zone: 'B', rack: 4, shelf: 1 },
    { id: 3, zone: 'C', rack: 1, shelf: 5 }
  ])

  // --- Сущность 2: Запчасти ---
  const parts = ref([
    {
      id: 1,
      name: 'Тормозные колодки передние',
      categoryId: 1,
      purchasePrice: 1500,
      retailPrice: 2800,
      article: 'TRW-4455',
      brand: 'TRW',
      supplierId: 1,
      storageId: 1
    },
    {
      id: 2,
      name: 'Масляный фильтр',
      categoryId: 3,
      purchasePrice: 450,
      retailPrice: 850,
      article: 'MANN-F77',
      brand: 'Mann',
      supplierId: 2,
      storageId: 2
    }
  ])

  // --- Сущность 5: Заказ-наряды ---
  const orders = ref([
    {
      id: 1,
      number: 'ЗН-001',
      car: 'Toyota Camry, А777АА 77',
      client: 'Иванов И.И.',
      totalCost: 3650,
      parts: [
        { partId: 1, quantity: 1, priceAtMoment: 2800 },
        { partId: 2, quantity: 1, priceAtMoment: 850 }
      ],
      date: '2024-05-20'
    }
  ])

  // --- Геттеры (Computed) для удобного отображения связанных данных ---
  const getCategoryName = (categoryId) => {
    return categories.value.find(c => c.id === categoryId)?.name || 'Не указана'
  }

  const getSupplierName = (supplierId) => {
    return suppliers.value.find(s => s.id === supplierId)?.name || 'Не указан'
  }

  const getStorageLocationString = (storageId) => {
    const loc = storageLocations.value.find(l => l.id === storageId)
    return loc ? `Зона ${loc.zone}, Стеллаж ${loc.rack}, Полка ${loc.shelf}` : 'Не указано'
  }

  // --- Методы для добавления данных (CRUD) ---
  function addPart(part) {
    const newId = Math.max(...parts.value.map(p => p.id), 0) + 1
    parts.value.push({ ...part, id: newId })
  }

  function addOrder(order) {
    const newId = Math.max(...orders.value.map(o => o.id), 0) + 1
    orders.value.push({ ...order, id: newId })
  }

  function addCategory(category) {
    const newId = Math.max(...categories.value.map(c => c.id), 0) + 1
    categories.value.push({ ...category, id: newId })
  }

  return {
    categories,
    suppliers,
    storageLocations,
    parts,
    orders,
    getCategoryName,
    getSupplierName,
    getStorageLocationString,
    addPart,
    addOrder,
    addCategory
  }
})