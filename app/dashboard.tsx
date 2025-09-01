import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Dimensions, Image, SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const tools = [
  { name: 'My Trips', icon: require('../assets/images/react-logo.png'), route: '/my-trips' },
  { name: 'Explore', icon: require('../assets/images/partial-react-logo.png'), route: '/explore' },
  { name: 'Bookings', icon: require('../assets/images/icon.png'), route: '/bookings' },
  { name: 'Profile', icon: require('../assets/images/adaptive-icon.png'), route: '/profile' },
  { name: 'Settings', icon: require('../assets/images/splash-icon.png'), route: '/settings' },
];

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('Weekly');
  // Example stats
  const stats = [
    { label: 'Total Products', value: 180, percent: 30, color: '#222' },
    { label: 'Total Orders', value: 210, percent: 70, color: '#3b82f6' },
    { label: 'Total Clients', value: 150, percent: 70, color: '#64748b' },
    { label: 'Revenue', value: 110, percent: 70, color: '#f43f5e' },
  ];
  const nextStep = 'Upload your travel documents';
  const level = {
    name: 'Getting Started',
    progress: 40,
    tasks: [
      { name: 'Make necessary file', done: true },
      { name: 'Pass required test', done: false },
      { name: 'Complete profile', done: false },
    ],
  };
  const screenWidth = Dimensions.get('window').width;
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Top: Title and Profile */}
        <View style={styles.topRow}>
          <Text style={styles.dashboardTitle}>Dashboard</Text>
          <Image source={require('../assets/images/react-logo.png')} style={styles.profileImgLarge} />
        </View>
        {/* Stat Cards Grid */}
        <View style={styles.cardGrid}>
          {stats.map((stat, idx) => (
            <View key={stat.label} style={[styles.statCard, idx === 0 && styles.statCardDark]}> 
              <Text style={[styles.statValue, idx === 0 && styles.statValueDark]}>{stat.value}</Text>
              <Text style={[styles.statLabel, idx === 0 && styles.statLabelDark]}>{stat.label}</Text>
              <View style={styles.progressBarWrap}>
                <View style={[styles.progressBar, { width: `${stat.percent}%`, backgroundColor: stat.color }]} />
                <View style={styles.progressBarBg} />
              </View>
              <Text style={styles.percentText}>{stat.percent}%</Text>
            </View>
          ))}
        </View>
        {/* Revenue Section */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Revenue</Text>
          <View style={styles.tabBar}>
            {['Monthly', 'Weekly', 'Today'].map(tab => (
              <TouchableOpacity key={tab} style={[styles.tabBtn, activeTab === tab && styles.tabBtnActive]} onPress={() => setActiveTab(tab)}>
                <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>{tab}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        {/* Chart Placeholder */}
        <View style={styles.chartCard}>
          <Text style={styles.chartPlaceholder}>[Chart Placeholder]</Text>
        </View>
      </ScrollView>
      {/* Bottom Tab Bar Placeholder */}
      <SafeAreaView style={styles.bottomTabBarSafe}>
        <View style={styles.bottomTabBar}>
          <TouchableOpacity style={[styles.tabIcon, styles.tabIconLeft]}>
            <Ionicons name="home-outline" size={24} color="#222" />
            <Text style={styles.tabIconText}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabIcon}>
            <Ionicons name="bar-chart-outline" size={24} color="#222" />
            <Text style={styles.tabIconText}>Analytics</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabIcon}>
            <Ionicons name="receipt-outline" size={24} color="#222" />
            <Text style={styles.tabIconText}>Orders</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.tabIcon}>
            <Ionicons name="settings-outline" size={24} color="#222" />
            <Text style={styles.tabIconText}>Settings</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
      {/* Sidebar overlay (from right) */}
      {sidebarOpen && (
        <View style={[styles.sidebarOverlay, { width: screenWidth, right: 0, left: undefined, flexDirection: 'row-reverse' }]}> 
          <TouchableOpacity style={styles.sidebarBg} onPress={() => setSidebarOpen(false)} activeOpacity={1} />
          <View style={styles.sidebar}>
            <Text style={styles.sidebarTitle}>Tools</Text>
            {/* Example tools list */}
            <TouchableOpacity style={styles.sidebarTool} activeOpacity={0.8}>
              <Image source={require('../assets/images/react-logo.png')} style={styles.sidebarIcon} />
              <Text style={styles.sidebarToolName}>My Trips</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.sidebarTool} activeOpacity={0.8}>
              <Image source={require('../assets/images/partial-react-logo.png')} style={styles.sidebarIcon} />
              <Text style={styles.sidebarToolName}>Explore</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    paddingTop: 48,
    paddingHorizontal: 18,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 8,
    textAlign: 'center',
  },
  subheader: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 24,
    textAlign: 'center',
  },
  menuButton: {
    position: 'absolute',
    top: 32,
    right: 24,
    zIndex: 10,
    padding: 8,
    backgroundColor: '#fff',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  menuLines: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 3,
  },
  menuLine: {
    width: 28,
    height: 3,
    backgroundColor: '#6366f1',
    borderRadius: 2,
    marginVertical: 2,
  },
  bigCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 24,
    marginTop: 64,
    marginBottom: 18,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  bigCardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 8,
  },
  bigCardText: {
    fontSize: 16,
    color: '#64748b',
    marginBottom: 16,
    textAlign: 'center',
  },
  bigCardButton: {
    backgroundColor: '#6366f1',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 24,
  },
  bigCardButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  levelCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 20,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  levelTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 10,
  },
  progressBarBg: {
    width: '100%',
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    marginBottom: 12,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 8,
    backgroundColor: '#6366f1',
    borderRadius: 4,
  },
  taskRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  taskText: {
    fontSize: 15,
    color: '#64748b',
  },
  taskDone: {
    textDecorationLine: 'line-through',
    color: '#6366f1',
  },
  taskStatus: {
    fontSize: 16,
    color: '#6366f1',
    fontWeight: 'bold',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 24,
    paddingHorizontal: 18,
    marginBottom: 12,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  sidebarIconBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  profileCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#e0e7ff',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  profileImg: {
    width: 32,
    height: 32,
    borderRadius: 16,
    resizeMode: 'cover',
  },
  planCard: {
    backgroundColor: '#fff',
    borderRadius: 18,
    padding: 24,
    marginBottom: 18,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  planTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 8,
  },
  planSubtitle: {
    fontSize: 15,
    color: '#64748b',
    marginBottom: 12,
  },
  planStepList: {
    marginTop: 4,
  },
  planStep: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  planStepText: {
    fontSize: 15,
    color: '#374151',
  },
  sidebarOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: '100%',
    flexDirection: 'row',
    zIndex: 100,
  },
  sidebarBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  sidebar: {
    width: 260,
    backgroundColor: '#fff',
    paddingVertical: 32,
    paddingHorizontal: 18,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
    borderTopRightRadius: 18,
    borderBottomRightRadius: 18,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  sidebarTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 18,
  },
  sidebarTool: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  sidebarIcon: {
    width: 32,
    height: 32,
    marginRight: 12,
    resizeMode: 'contain',
  },
  sidebarToolName: {
    fontSize: 16,
    color: '#6366f1',
    fontWeight: 'bold',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
    marginTop: 8,
  },
  dashboardTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#222',
  },
  profileImgLarge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    resizeMode: 'cover',
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    width: '48%',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 1,
  },
  statCardDark: {
    backgroundColor: '#222',
  },
  statValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 2,
  },
  statValueDark: {
    color: '#fff',
  },
  statLabel: {
    fontSize: 13,
    color: '#64748b',
    marginBottom: 8,
  },
  statLabelDark: {
    color: '#fff',
  },
  progressBarWrap: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    marginBottom: 4,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
  },
 
  sectionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#f3f4f6',
    borderRadius: 8,
    padding: 2,
  },
  tabBtn: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 6,
    marginHorizontal: 2,
  },
  tabBtnActive: {
    backgroundColor: '#222',
  },
  tabText: {
    fontSize: 13,
    color: '#222',
  },
  tabTextActive: {
    color: '#fff',
    fontWeight: 'bold',
  },
  chartCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 120,
  },
  chartPlaceholder: {
    color: '#64748b',
    fontSize: 16,
    fontStyle: 'italic',
  },
  bottomTabBarSafe: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    paddingBottom: 18, // Extra space for phone system buttons
  },
  bottomTabBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: 'transparent',
    paddingVertical: 14,
    paddingHorizontal: 8,
  },
  tabIcon: {
    alignItems: 'center',
    flex: 1,
    paddingVertical: 8,
    borderRadius: 12,
  },
  tabIconLeft: {
    marginLeft: 16,
  },
  tabIconText: {
    fontSize: 15,
    color: '#222',
    fontWeight: 'bold',
  },
  percentText: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: 'bold',
    alignSelf: 'flex-end',
    marginTop: 2,
  },
});
