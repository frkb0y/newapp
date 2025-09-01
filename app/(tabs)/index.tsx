
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TabStartPage() {
	return (
		<View style={styles.container}>
			<Text style={styles.title}>Welcome to StudyAbroad Pro</Text>
			<TouchableOpacity style={styles.button} onPress={() => router.push('/login')}>
				<Text style={styles.buttonText}>Login</Text>
			</TouchableOpacity>
			<TouchableOpacity style={styles.button} onPress={() => router.push('/signup')}>
				<Text style={styles.buttonText}>Sign Up</Text>
			</TouchableOpacity>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: 'center',
		alignItems: 'center',
		backgroundColor: '#f3f4f6',
	},
	title: {
		fontSize: 28,
		fontWeight: 'bold',
		color: '#3b82f6',
		marginBottom: 32,
	},
	button: {
		backgroundColor: '#6366f1',
		paddingVertical: 12,
		paddingHorizontal: 32,
		borderRadius: 24,
		marginVertical: 8,
	},
	buttonText: {
		color: '#fff',
		fontWeight: 'bold',
		fontSize: 18,
	},
});
