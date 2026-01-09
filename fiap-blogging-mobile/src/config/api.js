// Configuração da API
// Para testar no emulador Android, use: http://10.0.2.2:3000/api
// Para testar no dispositivo físico, use o IP da sua máquina: http://192.168.x.x:3000/api
// Para iOS simulator, use: http://localhost:3000/api

export const API_URL = 'http://10.0.2.2:3000/api'; // Android Emulator
// export const API_URL = 'http://localhost:3000/api'; // iOS Simulator
// export const API_URL = 'http://192.168.1.100:3000/api'; // Dispositivo físico (ajuste o IP)

export const API_ENDPOINTS = {
  // Auth
  LOGIN_TEACHER: '/auth/login/teacher',
  LOGIN_STUDENT: '/auth/login/student',
  PROFILE: '/auth/profile',
  
  // Posts
  POSTS: '/posts',
  POSTS_SEARCH: '/posts/search',
  POST_BY_ID: (id) => `/posts/${id}`,
  
  // Teachers
  TEACHERS: '/teachers',
  TEACHERS_SEARCH: '/teachers/search',
  TEACHER_BY_ID: (id) => `/teachers/${id}`,
  
  // Students
  STUDENTS: '/students',
  STUDENTS_SEARCH: '/students/search',
  STUDENT_BY_ID: (id) => `/students/${id}`,
};

