export interface Exercise {
  name: string;
  sets: number;
  reps: string;
  notes: string;
  youtubeUrl: string;
}

export interface WorkoutDay {
  day: string;
  title: string;
  type: string;
  exercises: Exercise[];
}

export const calisthenicsPlan: WorkoutDay[] = [
  {
    day: 'BUỔI 1',
    title: 'LỊCH TẬP CHO NGƯỜI MỚI (CALISTHENIC)',
    type: 'Full body',
    exercises: [
      { name: 'Push up', sets: 3, reps: '12', notes: 'Nếu khó có thể chuyển qua Incline push up', youtubeUrl: "https://www.youtube.com/watch?v=vee-Lzw03OA" },
      { name: 'Australian pull up', sets: 3, reps: '*12-10-8', notes: 'Tay cầm càng thấp thì càng khó', youtubeUrl: "https://www.youtube.com/watch?v=9nQAqfu1AmY" },
      { name: 'Squat', sets: 3, reps: '15', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=hOzIP_sDfU0" },
      { name: 'Chin up hold', sets: 3, reps: '15s', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=tkLrUnNZ0SY" },
      { name: 'Incline push up', sets: 3, reps: '15', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=KbQFoqpAFNU" },
      { name: 'Shoulder tap', sets: 3, reps: '30s', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=C6At19Q9i2Q" },
      { name: 'Boat hold', sets: 3, reps: '30s', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=Nj0s84NlkXo" },
      { name: 'Plank', sets: 3, reps: '30s', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=l_pYnZj2FJg" },
    ]
  },
  {
    day: 'BUỔI 2',
    title: 'LỊCH TẬP CHO NGƯỜI MỚI (CALISTHENIC)',
    type: 'Full body',
    exercises: [
      { name: 'Pull up', sets: 3, reps: '*6-5-5', notes: 'Thêm dây trợ lực sẽ dễ hơn', youtubeUrl: "https://www.youtube.com/watch?v=p9OStp0fkrs" },
      { name: 'Incline push up', sets: 3, reps: '15', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=KbQFoqpAFNU" },
      { name: 'Bench dips', sets: 3, reps: '10', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=XXvuYGCxpkk" },
      { name: 'Lunge', sets: 3, reps: '20', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=TWxYMMfwWz0" },
      { name: 'Jump squat', sets: 3, reps: '12', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=AjGB5cAuEAE" },
      { name: 'Wall sit', sets: 3, reps: '45s', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=SszDMOZvFuw" },
      { name: 'Leg raise', sets: 3, reps: '30s', notes: 'Lưng chạm sàn', youtubeUrl: "https://www.youtube.com/watch?v=q0JVBRHoLz4" },
      { name: 'Calf Raises', sets: 3, reps: '20', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=c5Kv6-fnTj8" },
    ]
  },
  {
    day: 'BUỔI 3',
    title: 'LỊCH TẬP CHO NGƯỜI MỚI (CALISTHENIC)',
    type: 'Full body',
    exercises: [
      { name: 'Push up', sets: 3, reps: '*15-12-10', notes: 'Nếu khó có thể chuyển qua Incline push up', youtubeUrl: "https://www.youtube.com/watch?v=vee-Lzw03OA" },
      { name: 'Jump squat', sets: 3, reps: '15', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=AjGB5cAuEAE" },
      { name: 'Chin up', sets: 3, reps: '*6-5-5', notes: 'Thêm dây trợ lực sẽ dễ hơn', youtubeUrl: "https://www.youtube.com/watch?v=YxS6CU7ayWc" },
      { name: 'Australian pull up', sets: 3, reps: '*12-10-8', notes: 'Tay cầm càng thấp thì càng khó', youtubeUrl: "https://www.youtube.com/watch?v=9nQAqfu1AmY" },
      { name: 'Mountain climber', sets: 3, reps: '30s', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=SfoBQkyrhbs" },
      { name: 'Glute Bridge', sets: 3, reps: '15', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=NlLi1c6S-H0" },
      { name: 'Bicycle crunches', sets: 3, reps: '30s', notes: '', youtubeUrl: "https://www.youtube.com/watch?v=cbKIDZ_XyjY" },
      { name: 'Burpee', sets: 3, reps: '12', notes: 'Giữ ở điểm trên cùng 3s', youtubeUrl: "https://www.youtube.com/watch?v=auBLPXO8Fww" },
    ]
  }
];
