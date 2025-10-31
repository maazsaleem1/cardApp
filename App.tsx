import React from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView, StatusBar } from 'react-native';

export default function App() {
  const user = {
    name: 'Muhammad Almas Saleem',
    image: 'https://media.licdn.com/dms/image/v2/D4D03AQGib5dS6l7iUQ/profile-displayphoto-shrink_200_200/B4DZciKSltHMAY-/0/1748624827126?e=2147483647&v=beta&t=eABraxdEmrcXWF3xbgAAfK1ZRoSKlLOuaNd8WxAA-2o',
    education: 'BS Computer Science',
    course: 'Mobile App Development',
    semester: '6th Semester',
    location: 'Karachi, Pakistan',
    contact: '+92 300 1234567',
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E293B" />
      
      {/* App Bar */}
      <View style={styles.appBar}>
        <Text style={styles.appBarTitle}>My Profile</Text>
      </View>

      {/* Profile Card */}
      <View style={styles.card}>
        <Image source={{ uri: user.image }} style={styles.image} resizeMode="cover" />

        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.subtitle}>Mobile App Developer</Text>

        <View style={styles.divider} />

        <View style={styles.detailContainer}>
          <Text style={styles.label}>🎓 Education:</Text>
          <Text style={styles.value}>{user.education}</Text>
        </View>

        <View style={styles.detailContainer}>
          <Text style={styles.label}>📘 Course:</Text>
          <Text style={styles.value}>{user.course}</Text>
        </View>

        <View style={styles.detailContainer}>
          <Text style={styles.label}>📅 Semester:</Text>
          <Text style={styles.value}>{user.semester}</Text>
        </View>

        <View style={styles.detailContainer}>
          <Text style={styles.label}>📍 Location:</Text>
          <Text style={styles.value}>{user.location}</Text>
        </View>

        <View style={styles.detailContainer}>
          <Text style={styles.label}>📞 Contact:</Text>
          <Text style={styles.value}>{user.contact}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
  },
  appBar: {
    width: '100%',
    height: 56,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  appBarTitle: {
    color: '#F8FAFC',
    fontSize: 20,
    fontWeight: '700',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginTop: 40,
    width: '90%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 6,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: '#38bdf8',
    marginBottom: 14,
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 10,
  },
  divider: {
    width: 50,
    height: 2,
    backgroundColor: '#38bdf8',
    marginVertical: 12,
  },
  detailContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
    alignSelf: 'flex-start',
  },
  label: {
    fontSize: 15,
    color: '#0F172A',
    fontWeight: '600',
    width: 120,
  },
  value: {
    fontSize: 15,
    color: '#334155',
  },
});
