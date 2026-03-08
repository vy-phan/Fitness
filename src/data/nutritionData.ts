export interface FoodItem {
  name: string;
  amount: string;
  protein: string;
  carbs: string;
  calories: string;
  image: string;
}

export interface FoodCategory {
  title: string;
  desc: string;
  color: string;
  bgFade: string;
  borderClass: string;
  foods: FoodItem[];
}

export const nutritionData: FoodCategory[] = [
  {
    title: 'Thực phẩm Giàu Protein (Động vật)',
    desc: 'Các nguồn đạm động vật phổ biến trong bữa ăn của người Việt giúp xây dựng và phục hồi cơ bắp.',
    color: 'text-emerald-600',
    bgFade: 'bg-emerald-500/10',
    borderClass: 'border-emerald-200',
    foods: [
      { name: 'Ức gà', amount: '100g', protein: '31g', carbs: '0g', calories: '165', image: '/nutrition/chicken.webp' },
      { name: 'Thịt bò nạc', amount: '100g', protein: '26g', carbs: '0g', calories: '250', image: '/nutrition/beef.webp' },
      { name: 'Thịt heo nạc', amount: '100g', protein: '27g', carbs: '0g', calories: '242', image: '/nutrition/pork.webp' },
      { name: 'Cá hồi', amount: '100g', protein: '20g', carbs: '0g', calories: '208', image: '/nutrition/salmon.webp' },
      { name: 'Cá thu', amount: '100g', protein: '19g', carbs: '0g', calories: '205', image: '/nutrition/mackerel.webp' },
      { name: 'Cá ngừ', amount: '100g', protein: '29g', carbs: '0g', calories: '184', image: '/nutrition/tuna.webp' },
      { name: 'Cá rô phi', amount: '100g', protein: '20g', carbs: '0g', calories: '128', image: '/nutrition/tilapia.webp' },
      { name: 'Tôm', amount: '100g', protein: '24g', carbs: '0g', calories: '99', image: '/nutrition/shrimp.webp' },
      { name: 'Trứng gà', amount: '1 quả', protein: '6g', carbs: '0.6g', calories: '70', image: '/nutrition/egg.webp' },
      { name: 'Sữa bò', amount: '200ml', protein: '6.8g', carbs: '10g', calories: '122', image: '/nutrition/milk.webp' },
      { name: 'Sữa chua', amount: '1 hũ (100g)', protein: '3.5g', carbs: '4.7g', calories: '59', image: '/nutrition/yogurt.webp' },
      { name: 'Phô mai', amount: '30g', protein: '7g', carbs: '1g', calories: '113', image: '/nutrition/cheese.webp' }
    ]
  },

  {
    title: 'Thực phẩm Giàu Đạm Thực Vật',
    desc: 'Nguồn đạm từ đậu, hạt và ngũ cốc quen thuộc trong bữa ăn người Việt.',
    color: 'text-cyan-600',
    bgFade: 'bg-cyan-500/10',
    borderClass: 'border-cyan-200',
    foods: [
      { name: 'Đậu phụ', amount: '100g', protein: '17g', carbs: '2g', calories: '144', image: '/nutrition/tofu.webp' },
      { name: 'Sữa đậu nành', amount: '200ml', protein: '7g', carbs: '4g', calories: '80', image: '/nutrition/soy-milk.webp' },
      { name: 'Đậu nành', amount: '100g', protein: '36g', carbs: '30g', calories: '446', image: '/nutrition/soybean.webp' },
      { name: 'Đậu xanh', amount: '100g', protein: '23g', carbs: '62g', calories: '347', image: '/nutrition/mung-bean.webp' },
      { name: 'Đậu đen', amount: '100g', protein: '9g', carbs: '23g', calories: '132', image: '/nutrition/black-bean.webp' },
      { name: 'Đậu đỏ', amount: '100g', protein: '8.7g', carbs: '22g', calories: '127', image: '/nutrition/red-bean.webp' },
      { name: 'Đậu lăng', amount: '100g', protein: '9g', carbs: '20g', calories: '116', image: '/nutrition/lentils.webp' },
      { name: 'Đậu phộng', amount: '100g', protein: '25g', carbs: '16g', calories: '567', image: '/nutrition/peanut.webp' },
      { name: 'Hạt điều', amount: '100g', protein: '18g', carbs: '30g', calories: '553', image: '/nutrition/cashew.webp' },
      { name: 'Hạt chia', amount: '30g', protein: '5g', carbs: '12g', calories: '138', image: '/nutrition/chia.webp' },
      { name: 'Yến mạch', amount: '100g', protein: '13g', carbs: '66g', calories: '389', image: '/nutrition/oats.webp' },
      { name: 'Gạo lứt', amount: '100g', protein: '4.5g', carbs: '77g', calories: '350', image: '/nutrition/brown-rice.webp' }
    ]
  }
];