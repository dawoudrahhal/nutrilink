import type { Application, ConsumerProfile, FoodLog, NutritionistProfile, User, WearableMetric } from '@/lib/types'

export const demoUsers: User[] = [
  { id: 'consumer-amira', role: 'consumer', name: 'Amira Hassan', email: 'amira@example.com', avatar: 'AH' },
  { id: 'nutritionist-maya', role: 'nutritionist', name: 'Dr. Maya Hassan', email: 'maya@example.com', avatar: 'MH' },
  { id: 'admin-team', role: 'admin', name: 'NutriLink Team', email: 'team@nutrilink.example', avatar: 'NL' },
]

export const demoConsumerProfile: ConsumerProfile = {
  userId: 'consumer-amira', goal: 'Feel stronger & more energized', height: 164, weight: 68,
  targets: { kcal: 1800, protein: 110, carbs: 210, fat: 60 }, restrictions: ['Peanut allergy'],
  devices: [
    { type: 'Apple Watch', connected: true, lastSync: '8 minutes ago' },
    { type: 'WHOOP', connected: true, lastSync: '12 minutes ago' },
    { type: 'Fitbit', connected: false }, { type: 'Garmin', connected: false },
    { type: 'Oura', connected: false }, { type: 'Samsung Galaxy Watch', connected: false },
  ],
}

export const demoNutritionistProfile: NutritionistProfile = {
  userId: 'nutritionist-maya', bio: 'Evidence-led nutrition with a focus on sustainable habits and metabolic health.',
  credentials: ['Registered Dietitian', 'MSc Clinical Nutrition'], specialties: ['Weight loss', 'Diabetes', 'Healthy habits'],
  price: 89, rating: 4.9, status: 'approved',
}

const dayNames = ['2025-11-17','2025-11-18','2025-11-19','2025-11-20','2025-11-21','2025-11-22','2025-11-23','2025-11-24','2025-11-25','2025-11-26','2025-11-27','2025-11-28','2025-11-29','2025-11-30']
const stepSeries = [7120, 8940, 10210, 6540, 11320, 8250, 9460, 8200, 10400, 7600, 9200, 11200, 6800, 8240]
const calorieSeries = [1680, 1855, 1920, 1760, 2010, 1825, 1940, 1860, 2010, 1740, 1925, 1820, 2080, 1420]

export const demoWearableMetrics: WearableMetric[] = dayNames.map((date, i) => ({
  userId: 'consumer-amira', date, steps: stepSeries[i], hr: 67 + (i % 8), kcalBurned: 410 + (i % 5) * 23,
  sleep: 6.8 + (i % 5) * 0.3, recovery: 68 + (i % 7) * 4, workouts: i % 3 === 0 ? 1 : 0,
}))

export const demoFoodLogs: FoodLog[] = dayNames.flatMap((date, i) => [
  { userId: 'consumer-amira', date, meal: 'Breakfast', foodId: i % 2 ? 'f7' : 'f11', servings: 1 },
  { userId: 'consumer-amira', date, meal: 'Lunch', foodId: i % 2 ? 'f8' : 'f4', servings: 1 },
  { userId: 'consumer-amira', date, meal: 'Dinner', foodId: i % 2 ? 'f12' : 'f5', servings: 1 },
  { userId: 'consumer-amira', date, meal: 'Snacks', foodId: i % 3 ? 'f19' : 'f24', servings: 1 },
])

export const demoApplications: Application[] = [
  { nutritionistId: 'app-reem', docs: ['Registered Dietitian License.pdf', 'MSc Clinical Nutrition.pdf', 'Professional liability.pdf'], status: 'pending', notes: '' },
  { nutritionistId: 'app-tarek', docs: ['Sports Nutrition Certificate.pdf'], status: 'pending', notes: '' },
  { nutritionistId: 'app-dina', docs: ['Registered Dietitian License.pdf', 'PCOS Training Certificate.pdf'], status: 'pending', notes: '' },
  { nutritionistId: 'app-mina', docs: ['Plant Based Nutrition Certificate.pdf'], status: 'pending', notes: '' },
  { nutritionistId: 'app-farah', docs: ['PhD Certificate.pdf', 'Clinical License.pdf'], status: 'pending', notes: '' },
]

export const demoClientCount = 8
export const demoCalorieHistory = calorieSeries
