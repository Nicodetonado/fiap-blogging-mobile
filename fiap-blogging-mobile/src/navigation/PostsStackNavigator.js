import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { useAuth } from '../contexts/AuthContext';

// Screens
import PostsListScreen from '../screens/posts/PostsListScreen';
import PostDetailScreen from '../screens/posts/PostDetailScreen';
import CreatePostScreen from '../screens/posts/CreatePostScreen';
import EditPostScreen from '../screens/posts/EditPostScreen';

const Stack = createStackNavigator();

const PostsStackNavigator = () => {
  const { isTeacher } = useAuth();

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
        name="PostsList"
        component={PostsListScreen}
        options={{ title: 'Posts Educacionais' }}
      />
      <Stack.Screen
        name="PostDetail"
        component={PostDetailScreen}
        options={{ title: 'Detalhes do Post' }}
      />
      
      {isTeacher && (
        <>
          <Stack.Screen
            name="CreatePost"
            component={CreatePostScreen}
            options={{ title: 'Criar Post' }}
          />
          <Stack.Screen
            name="EditPost"
            component={EditPostScreen}
            options={{ title: 'Editar Post' }}
          />
        </>
      )}
    </Stack.Navigator>
  );
};

export default PostsStackNavigator;

