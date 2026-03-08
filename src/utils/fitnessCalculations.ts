export type Gender = "male" | "female"

export type ActivityLevel =
  | "sedentary"
  | "light"
  | "moderate"
  | "active"
  | "very_active"

export type Goal =
  | "lose"
  | "maintain"
  | "gain"

export interface FitnessInput {
  weight: number // kg
  height: number // cm
  age: number
  gender: Gender
  activityLevel: ActivityLevel
  goal: Goal
  isSkinnyFat?: boolean | null
  waist?: number
}

export interface FitnessResult {
  bmi: number
  bmiCategory: string
  bmr: number
  tdee: number
  targetCalories: number
  protein: number
  carbs: number
  fats: number
  fatLevel: string
  bodyFatEstimate: number
  targetWeight: number
  targetBodyFat: number
  advice: string
}

function round(num: number) {
  return Math.round(num * 10) / 10
}

export function calculateBMI(weight: number, height: number) {
  const h = height / 100
  return weight / (h * h)
}

export function getBMICategory(bmi: number) {
  if (bmi < 18.5) return "Thiếu cân"
  if (bmi < 25) return "Bình thường"
  if (bmi < 30) return "Thừa cân"
  return "Béo phì"
}

export function calculateBMR(
  weight: number,
  height: number,
  age: number,
  gender: Gender
) {
  if (gender === "male") {
    return 10 * weight + 6.25 * height - 5 * age + 5
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161
  }
}

export function getActivityMultiplier(level: ActivityLevel) {
  switch (level) {
    case "sedentary": return 1.2
    case "light": return 1.375
    case "moderate": return 1.55
    case "active": return 1.725
    case "very_active": return 1.9
    default: return 1.2
  }
}

export function calculateTDEE(bmr: number, activityLevel: ActivityLevel) {
  const multiplier = getActivityMultiplier(activityLevel)
  return bmr * multiplier
}

export function calculateTargetCalories(tdee: number, goal: Goal) {
  switch (goal) {
    case "lose": return tdee - 500
    case "gain": return tdee + 300
    case "maintain":
    default: return tdee
  }
}

export function calculateFitness(input: FitnessInput): FitnessResult {
  const bmi = calculateBMI(input.weight, input.height)
  const bmr = calculateBMR(input.weight, input.height, input.age, input.gender)
  const tdee = calculateTDEE(bmr, input.activityLevel)
  const targetCalories = calculateTargetCalories(tdee, input.goal)

  // Calisthenics specific calculations
  const protein = Math.round(input.weight * 2.2) // High protein for recovery
  const fats = Math.round(input.weight * 0.9)
  const carbs = Math.round((targetCalories - (protein * 4) - (fats * 9)) / 4)

  // Fat level and Body Fat Estimations
  let fatLevel = "Bình thường"
  let bodyFatEstimate = 15

  if (bmi < 18.5) { 
    fatLevel = "Thấp (Gầy)"; 
    bodyFatEstimate = 10 
  } else if (bmi < 25) {
    if (input.isSkinnyFat) {
      fatLevel = "Mỡ bụng (Skinny Fat)"
      bodyFatEstimate = 22
      if (input.waist && input.waist > (input.height * 0.5)) {
        fatLevel = "Cao (Mỡ nội tạng)"
        bodyFatEstimate = 26
      }
    } else {
      fatLevel = "Cân đối"
      bodyFatEstimate = 15
    }
  } else if (bmi < 30) {
    fatLevel = "Thừa cân"
    bodyFatEstimate = 28
  } else {
    fatLevel = "Béo phì"
    bodyFatEstimate = 35
  }

  // Target Weight Logic (Aiming for BMI ~22-23 for athletic look)
  const heightM = input.height / 100
  const targetWeight = Math.round(22.5 * heightM * heightM)
  const targetBodyFat = 12 // Standard athletic goal

  // Dynamic Advice
  let advice = ""
  if (input.goal === "lose") advice = "Ưu tiên thâm hụt calo và duy trì lượng protein cao để giữ cơ. Tập các bài cơ bản: Push-up, Pull-up."
  else if (input.goal === "gain") advice = "Thặng dư calo nhẹ và tập trung vào Progressive Overload. Ăn nhiều tinh bột phức hợp trước buổi tập."
  else advice = "Duy trì cân nặng hiện tại và tập trung vào các kỹ năng (Skills) như Handstand hoặc Planche."

  return {
    bmi: round(bmi),
    bmiCategory: getBMICategory(bmi),
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    targetCalories: Math.round(targetCalories),
    protein,
    carbs,
    fats,
    fatLevel,
    bodyFatEstimate,
    targetWeight,
    targetBodyFat,
    advice
  }
}