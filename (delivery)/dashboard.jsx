import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function DeliveryDashboard() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="heart" size={22} color="#2BAE9C" />
          <Text style={styles.headerTitle}>Delivery Dashboard</Text>
        </View>

        <Image
          source={{ uri: 'https://i.pravatar.cc/100' }}
          style={styles.avatar}
        />
      </View>

      {/* Earnings */}
      <View style={styles.earningsCard}>
        <Text style={styles.earningsTitle}>My Earnings</Text>
        <Text style={styles.amount}>$1,250.75</Text>
        <Text style={styles.subText}>Deliveries Completed</Text>
        <Text style={styles.count}>187</Text>
      </View>

      {/* Active Deliveries */}
      <Text style={styles.sectionTitle}>Active Deliveries</Text>

      <DeliveryCard
        name="Alice Wonderland"
        status="Pending"
        button="Accept"
        color="#2BAE9C"
      />

      <DeliveryCard
        name="Bob The Builder"
        status="Picking Up"
        button="Picked Up"
        color="#2D89EF"
      />

      <DeliveryCard
        name="Charlie Chaplin"
        status="Delivering"
        button="Delivered"
        color="#999"
        disabled
      />

      {/* Account */}
      <Text style={styles.sectionTitle}>Account</Text>

      <AccountItem icon="person-outline" label="My Profile" />

      <AccountItem
        icon="log-out-outline"
        label="Logout"
        color="red"
        onPress={() => router.replace('/')}
      />
    </ScrollView>
  );
}

/* ---------- COMPONENTS ---------- */

const DeliveryCard = ({ name, status, button, color, disabled }) => (
  <View style={styles.deliveryCard}>
    <View style={styles.cardHeader}>
      <Text style={styles.name}>{name}</Text>
      <Text style={[styles.status, { color }]}>{status}</Text>
    </View>

    <Text style={styles.order}>Order ID: DP00X</Text>

    <Text style={styles.address}>📍 Pickup: Any Street</Text>
    <Text style={styles.address}>📍 Delivery: Any Avenue</Text>

    <TouchableOpacity
      style={[
        styles.actionBtn,
        { backgroundColor: color },
        disabled && { backgroundColor: '#ccc' },
      ]}
      disabled={disabled}
    >
      <Text style={styles.btnText}>{button}</Text>
    </TouchableOpacity>
  </View>
);

const AccountItem = ({ icon, label, onPress, color = '#000' }) => (
  <TouchableOpacity style={styles.accountItem} onPress={onPress}>
    <Ionicons name={icon} size={20} color={color} />
    <Text style={[styles.accountText, { color }]}>{label}</Text>
    <Ionicons name="chevron-forward" size={18} color="#999" />
  </TouchableOpacity>
);

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fafafa',
    padding: 16,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },

  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },

  earningsCard: {
    backgroundColor: '#E9F7F4',
    padding: 16,
    borderRadius: 14,
    marginBottom: 20,
  },

  earningsTitle: {
    fontWeight: '600',
    marginBottom: 6,
  },

  amount: {
    fontSize: 26,
    fontWeight: '700',
    color: '#2BAE9C',
  },

  subText: {
    marginTop: 10,
    color: '#666',
  },

  count: {
    fontSize: 18,
    fontWeight: '600',
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginVertical: 12,
  },

  deliveryCard: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
  },

  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  name: {
    fontWeight: '600',
  },

  status: {
    fontWeight: '600',
  },

  order: {
    marginVertical: 6,
    color: '#666',
  },

  address: {
    fontSize: 13,
    color: '#666',
  },

  actionBtn: {
    marginTop: 12,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },

  btnText: {
    color: '#fff',
    fontWeight: '600',
  },

  accountItem: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  accountText: {
    flex: 1,
    marginLeft: 10,
    fontWeight: '500',
  },
});