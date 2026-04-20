import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAutoserviceStore = defineStore('autoservice', () => {
  // Категории запчастей
  const categories = ref([
    { id: 1, name: 'Тормозная система', description: 'Колодки, диски, суппорты, шланги' },
    { id: 2, name: 'Кузов', description: 'Бамперы, фары, зеркала, капоты, двери' },
    { id: 3, name: 'Двигатель', description: 'Ремни, свечи, фильтры, прокладки' },
    { id: 4, name: 'Подвеска', description: 'Амортизаторы, пружины, рычаги' },
    { id: 5, name: 'Трансмиссия', description: 'Сцепление, ШРУСы, подшипники' }
  ])

  // Поставщики (5 штук)
  const suppliers = ref([
    { id: 1, name: 'ООО "АвтоДеталь"', contact: '+7 (900) 111-22-33', email: 'info@autodetal.ru' },
    { id: 2, name: 'ИП Петров А.С.', contact: '+7 (901) 222-33-44', email: 'petrov@parts.ru' },
    { id: 3, name: 'ГК "АвтоЗапчасть"', contact: '+7 (902) 333-44-55', email: 'sales@autozap.ru' },
    { id: 4, name: 'ООО "ТехноАвто"', contact: '+7 (903) 444-55-66', email: 'tech@auto-parts.ru' },
    { id: 5, name: 'Империя Запчастей', contact: '+7 (904) 555-66-77', email: 'imperia@parts.com' }
  ])

  // Места хранения (3 зоны, по 10 стеллажей в каждой)
  const storageLocations = ref([
    // Зона A (10 стеллажей)
    { id: 1, zone: 'A', rack: 1 },
    { id: 2, zone: 'A', rack: 2 },
    { id: 3, zone: 'A', rack: 3 },
    { id: 4, zone: 'A', rack: 4 },
    { id: 5, zone: 'A', rack: 5 },
    { id: 6, zone: 'A', rack: 6 },
    { id: 7, zone: 'A', rack: 7 },
    { id: 8, zone: 'A', rack: 8 },
    { id: 9, zone: 'A', rack: 9 },
    { id: 10, zone: 'A', rack: 10 },
    // Зона B (10 стеллажей)
    { id: 11, zone: 'B', rack: 1 },
    { id: 12, zone: 'B', rack: 2 },
    { id: 13, zone: 'B', rack: 3 },
    { id: 14, zone: 'B', rack: 4 },
    { id: 15, zone: 'B', rack: 5 },
    { id: 16, zone: 'B', rack: 6 },
    { id: 17, zone: 'B', rack: 7 },
    { id: 18, zone: 'B', rack: 8 },
    { id: 19, zone: 'B', rack: 9 },
    { id: 20, zone: 'B', rack: 10 },
    // Зона C (10 стеллажей)
    { id: 21, zone: 'C', rack: 1 },
    { id: 22, zone: 'C', rack: 2 },
    { id: 23, zone: 'C', rack: 3 },
    { id: 24, zone: 'C', rack: 4 },
    { id: 25, zone: 'C', rack: 5 },
    { id: 26, zone: 'C', rack: 6 },
    { id: 27, zone: 'C', rack: 7 },
    { id: 28, zone: 'C', rack: 8 },
    { id: 29, zone: 'C', rack: 9 },
    { id: 30, zone: 'C', rack: 10 }
  ])

  // Запчасти (добавим больше для демонстрации)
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
      storageId: 11
    },
    {
      id: 3,
      name: 'Передний бампер',
      categoryId: 2,
      purchasePrice: 5000,
      retailPrice: 9500,
      article: 'BM-2023',
      brand: 'AutoParts',
      supplierId: 3,
      storageId: 21
    },
    {
      id: 4,
      name: 'Амортизатор передний',
      categoryId: 4,
      purchasePrice: 3200,
      retailPrice: 5800,
      article: 'KYB-3344',
      brand: 'KYB',
      supplierId: 4,
      storageId: 5
    },
    {
      id: 5,
      name: 'Комплект сцепления',
      categoryId: 5,
      purchasePrice: 8500,
      retailPrice: 14500,
      article: 'SACHS-2299',
      brand: 'Sachs',
      supplierId: 5,
      storageId: 15
    },
    {
      id: 6,
      name: 'Свечи зажигания (комплект)',
      categoryId: 3,
      purchasePrice: 1200,
      retailPrice: 2200,
      article: 'NGK-7788',
      brand: 'NGK',
      supplierId: 1,
      storageId: 25
    },
    {
      id: 7,
      name: 'Тормозной диск передний',
      categoryId: 1,
      purchasePrice: 2800,
      retailPrice: 4800,
      article: 'BREMBO-9911',
      brand: 'Brembo',
      supplierId: 3,
      storageId: 3
    }
  ])

  // Заказ-наряды
  const orders = ref([
    {
      id: 1,
      number: 'ЗН-001',
      car: 'Toyota Camry, А777АА 77',
      client: 'Иванов И.И.',
      phone: '+7 (999) 123-45-67',
      totalCost: 3650,
      parts: [
        { partId: 1, quantity: 1, priceAtMoment: 2800 },
        { partId: 2, quantity: 1, priceAtMoment: 850 }
      ],
      date: '2024-05-20',
      status: 'Выполнен'
    }
  ])

  // Геттеры
  const getCategoryName = (categoryId) => {
    return categories.value.find(c => c.id === categoryId)?.name || 'Не указана'
  }

  const getSupplierName = (supplierId) => {
    return suppliers.value.find(s => s.id === supplierId)?.name || 'Не указан'
  }

  const getStorageLocationString = (storageId) => {
    const loc = storageLocations.value.find(l => l.id === storageId)
    return loc ? `Зона ${loc.zone}, Стеллаж ${loc.rack}` : 'Не указано'
  }

  const getPartById = (partId) => {
    return parts.value.find(p => p.id === partId)
  }

  // Методы
  function addPart(part) {
    const newId = Math.max(...parts.value.map(p => p.id), 0) + 1
    parts.value.push({ ...part, id: newId })
  }

  function addOrder(order) {
    const newId = Math.max(...orders.value.map(o => o.id), 0) + 1
    const orderNumber = `ЗН-${String(orders.value.length + 1).padStart(3, '0')}`
    orders.value.push({ 
      ...order, 
      id: newId, 
      number: orderNumber,
      date: new Date().toISOString().slice(0, 10),
      status: 'В работе'
    })
  }

  function addCategory(category) {
    const newId = Math.max(...categories.value.map(c => c.id), 0) + 1
    categories.value.push({ ...category, id: newId })
  }

  function updateOrderStatus(orderId, status) {
    const order = orders.value.find(o => o.id === orderId)
    if (order) {
      order.status = status
    }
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
    getPartById,
    addPart,
    addOrder,
    addCategory,
    updateOrderStatus
  }
})