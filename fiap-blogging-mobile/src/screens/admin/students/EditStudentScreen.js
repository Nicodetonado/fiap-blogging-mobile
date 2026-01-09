import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { studentService } from '../../../services/student.service';

const EditStudentScreen = ({ route, navigation }) => {
  const { studentId } = route.params;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [grade, setGrade] = useState('');
  const [enrollmentNumber, setEnrollmentNumber] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadStudent();
  }, [studentId]);

  const loadStudent = async () => {
    try {
      const result = await studentService.getStudentById(studentId);

      if (result.success) {
        const student = result.data;
        setName(student.name);
        setEmail(student.email);
        setGrade(student.grade || '');
        setEnrollmentNumber(student.enrollmentNumber || '');
      } else {
        Alert.alert('Erro', result.message);
        navigation.goBack();
      }
    } catch (error) {
      Alert.alert('Erro', 'Erro ao carregar aluno');
      navigation.goBack();
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async () => {
    if (!name.trim() || !email.trim()) {
      Alert.alert('Erro', 'Por favor, preencha nome e email');
      return;
    }

    setSaving(true);

    try {
      const studentData = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        grade: grade.trim() || undefined,
        enrollmentNumber: enrollmentNumber.trim() || undefined,
      };

      const result = await studentService.updateStudent(studentId, studentData);

      if (result.success) {
        Alert.alert('Sucesso', 'Aluno atualizado com sucesso', [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]);
      } else {
        Alert.alert('Erro', result.message);
      }
    } catch (error) {
      Alert.alert('Erro', 'Erro ao atualizar aluno');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#34C759" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.form}>
          <Text style={styles.label}>Nome *</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite o nome completo"
            value={name}
            onChangeText={setName}
            editable={!saving}
            maxLength={100}
          />

          <Text style={styles.label}>Email *</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite o email"
            value={email}
            onChangeText={setEmail}
            editable={!saving}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Série</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite a série"
            value={grade}
            onChangeText={setGrade}
            editable={!saving}
            maxLength={50}
          />

          <Text style={styles.label}>Número de Matrícula</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite o número de matrícula"
            value={enrollmentNumber}
            onChangeText={setEnrollmentNumber}
            editable={!saving}
          />

          <TouchableOpacity
            style={[styles.button, saving && styles.buttonDisabled]}
            onPress={handleUpdate}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Salvar Alterações</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  form: {
    flex: 1,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  button: {
    backgroundColor: '#34C759',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default EditStudentScreen;

