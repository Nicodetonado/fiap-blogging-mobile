import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

// Screens
import AdminDashboardScreen from '../screens/admin/AdminDashboardScreen';
import TeachersListScreen from '../screens/admin/teachers/TeachersListScreen';
import CreateTeacherScreen from '../screens/admin/teachers/CreateTeacherScreen';
import EditTeacherScreen from '../screens/admin/teachers/EditTeacherScreen';
import StudentsListScreen from '../screens/admin/students/StudentsListScreen';
import CreateStudentScreen from '../screens/admin/students/CreateStudentScreen';
import EditStudentScreen from '../screens/admin/students/EditStudentScreen';
import PostsAdminScreen from '../screens/admin/posts/PostsAdminScreen';

const Stack = createStackNavigator();

const AdminStackNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="AdminDashboard"
        component={AdminDashboardScreen}
        options={{ title: 'Administração' }}
      />
      
      {/* Teachers */}
      <Stack.Screen
        name="TeachersList"
        component={TeachersListScreen}
        options={{ title: 'Professores' }}
      />
      <Stack.Screen
        name="CreateTeacher"
        component={CreateTeacherScreen}
        options={{ title: 'Cadastrar Professor' }}
      />
      <Stack.Screen
        name="EditTeacher"
        component={EditTeacherScreen}
        options={{ title: 'Editar Professor' }}
      />
      
      {/* Students */}
      <Stack.Screen
        name="StudentsList"
        component={StudentsListScreen}
        options={{ title: 'Alunos' }}
      />
      <Stack.Screen
        name="CreateStudent"
        component={CreateStudentScreen}
        options={{ title: 'Cadastrar Aluno' }}
      />
      <Stack.Screen
        name="EditStudent"
        component={EditStudentScreen}
        options={{ title: 'Editar Aluno' }}
      />
      
      {/* Posts Admin */}
      <Stack.Screen
        name="PostsAdmin"
        component={PostsAdminScreen}
        options={{ title: 'Gerenciar Posts' }}
      />
    </Stack.Navigator>
  );
};

export default AdminStackNavigator;

