import AsyncStorage from '@react-native-async-storage/async-storage'

const MENU_KEY = 'MENU_ITEMS_V1'
const ORDERS_KEY = 'ORDERS_V1'
const NEXT_TOKEN_KEY = 'NEXT_ORDER_TOKEN_V1'
const SEEDED_KEY = 'APP_SEEDED_V1'
const USERS_KEY = 'USERS_V1'

function padToken(num: number) {
  return String(num).padStart(4, '0')
}

// Seeded menu items matching the user's specification, separated by Food Court 1 and 2
const initialMenu = [
  // Food Court 1 - Main Dishes
  { id: 'fc1_plain_rice', name: 'Plain Rice', price: 25, stores: ['Food Court 1'], nutrients: '200 kcal (Carbs: 45g, Protein: 4g, Fat: 0.5g)', category: 'Main Dish' },
  { id: 'fc1_chicken_curry', name: 'Chicken Curry (1 cup)', price: 70, stores: ['Food Court 1'], nutrients: '280 kcal (Carbs: 10g, Protein: 20g, Fat: 18g)', category: 'Main Dish' },
  { id: 'fc1_veg_curry', name: 'Veg Curry (1 cup)', price: 40, stores: ['Food Court 1'], nutrients: '150 kcal (Carbs: 20g, Protein: 5g, Fat: 6g)', category: 'Main Dish' },
  // Food Court 1 - Side Dishes
  { id: 'fc1_curd', name: 'Curd (1 cup)', price: 20, stores: ['Food Court 1'], nutrients: '100 kcal (Carbs: 6g, Protein: 5g, Fat: 4g)', category: 'Side Dish' },
  { id: 'fc1_aloo_fry', name: 'Aloo Fry (1 cup)', price: 25, stores: ['Food Court 1'], nutrients: '180 kcal (Carbs: 20g, Protein: 3g, Fat: 8g)', category: 'Side Dish' },
  { id: 'fc1_papad', name: 'Papad (2 pcs)', price: 10, stores: ['Food Court 1'], nutrients: '80 kcal (Carbs: 8g, Protein: 1g, Fat: 5g)', category: 'Side Dish' },
  // Food Court 1 - Snacks
  { id: 'fc1_idli', name: 'Idli (2 pcs)', price: 25, stores: ['Food Court 1'], nutrients: '150 kcal (Carbs: 30g, Protein: 4g, Fat: 1g)', category: 'Snack' },
  { id: 'fc1_poha', name: 'Poha (1 plate)', price: 30, stores: ['Food Court 1'], nutrients: '250 kcal (Carbs: 45g, Protein: 6g, Fat: 6g)', category: 'Snack' },
  // Food Court 1 - Beverages
  { id: 'fc1_tea', name: 'Tea (1 cup)', price: 10, stores: ['Food Court 1'], nutrients: '60 kcal (Carbs: 8g, Protein: 2g, Fat: 2g)', category: 'Beverages' },
  { id: 'fc1_lassi', name: 'Lassi (1 glass)', price: 35, stores: ['Food Court 1'], nutrients: '220 kcal (Carbs: 28g, Protein: 7g, Fat: 8g)', category: 'Beverages' },
  // Food Court 1 - Sweets
  { id: 'fc1_gulab', name: 'Gulab Jamun (2 pcs)', price: 25, stores: ['Food Court 1'], nutrients: '300 kcal (Carbs: 50g, Protein: 4g, Fat: 12g)', category: 'Sweets' },

  // Food Court 2 - Main Dishes
  { id: 'fc2_chapati', name: 'Chapati (2 pcs)', price: 20, stores: ['Food Court 2'], nutrients: '210 kcal (Carbs: 40g, Protein: 6g, Fat: 3g)', category: 'Main Dish' },
  { id: 'fc2_dal', name: 'Dal (1 cup)', price: 30, stores: ['Food Court 2'], nutrients: '180 kcal (Carbs: 25g, Protein: 9g, Fat: 5g)', category: 'Main Dish' },
  { id: 'fc2_paneer_curry', name: 'Paneer Curry (1 cup)', price: 60, stores: ['Food Court 2'], nutrients: '320 kcal (Carbs: 12g, Protein: 14g, Fat: 22g)', category: 'Main Dish' },
  { id: 'fc2_chole_bhature', name: 'Chole Bhature (1 plate)', price: 65, stores: ['Food Court 2'], nutrients: '450 kcal (Carbs: 55g, Protein: 12g, Fat: 20g)', category: 'Main Dish' },
  // Food Court 2 - Side Dishes
  { id: 'fc2_raita', name: 'Raita (1 cup)', price: 20, stores: ['Food Court 2'], nutrients: '90 kcal (Carbs: 8g, Protein: 3g, Fat: 4g)', category: 'Side Dish' },
  { id: 'fc2_mixed_salad', name: 'Mixed Veg Salad (1 plate)', price: 25, stores: ['Food Court 2'], nutrients: '120 kcal (Carbs: 15g, Protein: 4g, Fat: 2g)', category: 'Side Dish' },
  { id: 'fc2_pickle', name: 'Pickle (small serving)', price: 5, stores: ['Food Court 2'], nutrients: '40 kcal (Carbs: 4g, Protein: 1g, Fat: 2g)', category: 'Side Dish' },
  // Food Court 2 - Snacks
  { id: 'fc2_dosa', name: 'Dosa (Plain, 1 pc)', price: 35, stores: ['Food Court 2'], nutrients: '180 kcal (Carbs: 35g, Protein: 4g, Fat: 3g)', category: 'Snack' },
  { id: 'fc2_samosa', name: 'Samosa (1 pc)', price: 20, stores: ['Food Court 2'], nutrients: '140 kcal (Carbs: 18g, Protein: 3g, Fat: 7g)', category: 'Snack' },
  // Food Court 2 - Beverages
  { id: 'fc2_coffee', name: 'Coffee (1 cup)', price: 15, stores: ['Food Court 2'], nutrients: '70 kcal (Carbs: 9g, Protein: 2g, Fat: 2g)', category: 'Beverages' },
  { id: 'fc2_buttermilk', name: 'Buttermilk (1 glass)', price: 15, stores: ['Food Court 2'], nutrients: '50 kcal (Carbs: 6g, Protein: 2g, Fat: 1g)', category: 'Beverages' },
  // Food Court 2 - Sweets
  { id: 'fc2_jalebi', name: 'Jalebi (50g)', price: 20, stores: ['Food Court 2'], nutrients: '250 kcal (Carbs: 55g, Protein: 3g, Fat: 8g)', category: 'Sweets' },
]

export async function seedIfNeeded() {
  try {
    const seeded = await AsyncStorage.getItem(SEEDED_KEY)
    if (seeded) return

    await AsyncStorage.setItem(MENU_KEY, JSON.stringify(initialMenu))
    await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify([]))
    await AsyncStorage.setItem(NEXT_TOKEN_KEY, '1')

    // Seed a default admin user and an example student
    const defaultUsers = [
      { id: 'admin-1', name: 'Admin', email: 'admin@school.edu', password: 'admin123', role: 'admin' },
      { id: 'student-1', name: 'Test Student', email: 'student@school.edu', password: 'student123', role: 'student' },
    ]
    await AsyncStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers))

    await AsyncStorage.setItem(SEEDED_KEY, '1')
  } catch (e) {
    console.warn('Seeding failed', e)
  }
}

export async function getMenu() {
  const raw = await AsyncStorage.getItem(MENU_KEY)
  return raw ? JSON.parse(raw) : []
}

export async function setMenu(items: any[]) {
  await AsyncStorage.setItem(MENU_KEY, JSON.stringify(items))
}

export async function getOrders() {
  const raw = await AsyncStorage.getItem(ORDERS_KEY)
  return raw ? JSON.parse(raw) : []
}

export async function getUsers() {
  const raw = await AsyncStorage.getItem(USERS_KEY)
  return raw ? JSON.parse(raw) : []
}

export async function findUserByEmail(email: string) {
  const users = await getUsers()
  return users.find((u: any) => u.email === email) || null
}

export async function addUser(user: { name: string; email: string; password: string; role?: string }) {
  const users = await getUsers()
  const id = `user-${Date.now()}`
  const newUser = { id, name: user.name, email: user.email, password: user.password, role: user.role || 'student' }
  users.push(newUser)
  await AsyncStorage.setItem(USERS_KEY, JSON.stringify(users))
  return newUser
}

export async function addOrder(order: any) {
  // order: { studentName, items, total, store, time, notes }
  const rawOrders = await AsyncStorage.getItem(ORDERS_KEY)
  const orders = rawOrders ? JSON.parse(rawOrders) : []

  // get next token number
  const rawToken = await AsyncStorage.getItem(NEXT_TOKEN_KEY)
  let tokenNum = rawToken ? parseInt(rawToken, 10) : 1
  const tokenId = padToken(tokenNum)
  tokenNum += 1
  await AsyncStorage.setItem(NEXT_TOKEN_KEY, String(tokenNum))

  // Create a readable token that includes student name, order id, and item names
  const safeName = (order.studentName || 'Student').replace(/\s+/g, '_')
  const itemNames = (order.items || []).map((i:any) => i.name.replace(/\s+/g, '_')).join('+')
  const tokenStr = `${safeName}_${tokenId}_${itemNames}`

  const newOrder = {
    id: String(Date.now()),
    token: tokenStr,
    tokenId, // raw padded number like 0001
    studentName: order.studentName,
    items: order.items,
    total: order.total,
    store: order.store,
    time: order.time || null,
    notes: order.notes || {},
    paymentStatus: 'pending',
    createdAt: new Date().toISOString(),
  }

  orders.unshift(newOrder)
  await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
  return newOrder
}

export async function updateOrderStatus(orderId: string, status: string) {
  const rawOrders = await AsyncStorage.getItem(ORDERS_KEY)
  const orders = rawOrders ? JSON.parse(rawOrders) : []
  const idx = orders.findIndex((o: any) => o.id === orderId)
  if (idx !== -1) {
    orders[idx].paymentStatus = status
    await AsyncStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
    return orders[idx]
  }
  return null
}

export async function clearAllData() {
  await AsyncStorage.removeItem(MENU_KEY)
  await AsyncStorage.removeItem(ORDERS_KEY)
  await AsyncStorage.removeItem(NEXT_TOKEN_KEY)
  await AsyncStorage.removeItem(SEEDED_KEY)
  await AsyncStorage.removeItem(USERS_KEY)
}

export async function setMenuItemAvailability(itemId: string, stores: string[]) {
  const items = await getMenu()
  const idx = items.findIndex((i: any) => i.id === itemId)
  if (idx !== -1) {
    items[idx].stores = stores
    await setMenu(items)
    return items[idx]
  }
  return null
}

export async function addMenuItem(item: any) {
  const items = await getMenu()
  // ensure id
  if (!item.id) item.id = `menu-${Date.now()}`
  items.push(item)
  await setMenu(items)
  return item
}

export async function removeMenuItem(itemId: string) {
  const items = await getMenu()
  const filtered = items.filter((i:any)=>i.id !== itemId)
  await setMenu(filtered)
  return true
}

export async function updateMenuItem(itemId: string, updates: Partial<any>) {
  const items = await getMenu()
  const idx = items.findIndex((i:any)=>i.id === itemId)
  if (idx === -1) return null
  const updated = { ...items[idx], ...updates }
  items[idx] = updated
  await setMenu(items)
  return updated
}