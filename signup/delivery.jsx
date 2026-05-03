import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
  Modal,
  FlatList,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import * as DocumentPicker from 'expo-document-picker';
import { StyleSheet } from 'react-native';

const BANKS = [
  'State Bank of India',
  'HDFC Bank',
  'ICICI Bank',
  'Axis Bank',
  'Punjab National Bank',
  'Canara Bank',
  'Bank of Baroda',
];

export default function DeliveryPartner() {
  const router = useRouter();

  const [licenseDoc, setLicenseDoc] = useState(null);
  const [insuranceDoc, setInsuranceDoc] = useState(null);

  const [bankName, setBankName] = useState('');
  const [showBankModal, setShowBankModal] = useState(false);

  const pickDocument = async (setFile) => {
    const result = await DocumentPicker.getDocumentAsync({
      type: [
        'application/pdf',
        'image/jpeg',
        'image/png',
      ],
      copyToCacheDirectory: true,
    });

    if (!result.canceled) {
      setFile(result.assets[0]);
    }
  };

  return (
    <>
      <ScrollView
        style={styles.container}
        contentInsetAdjustmentBehavior="never"
        showsVerticalScrollIndicator={false}
      >

        {/* Header Overlay */}
        <View style={styles.headerOverlay}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitleOverlay}>
      
          </Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Banner Text */}
        <View style={styles.bannerText}>
          <Text style={styles.bannerTitle}>Join Our Delivery Team!</Text>
          <Text style={styles.bannerSubtitle}>
            Deliver smiles and earn on your schedule.
          </Text>
        </View>

        {/* Personal Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Personal Details</Text>

          <Text style={styles.label}>Full Name</Text>
          <View style={styles.inputBox}>
            <Ionicons name="person-outline" size={18} color="#777" />
            <TextInput style={styles.input} placeholder="John Doe" />
          </View>

          <Text style={styles.label}>Phone Number</Text>
          <View style={styles.inputBox}>
            <Ionicons name="call-outline" size={18} color="#777" />
            <TextInput
              style={styles.input}
              placeholder="+91 9876543210"
              keyboardType="phone-pad"
            />
          </View>

          <Text style={styles.label}>Email Address</Text>
          <View style={styles.inputBox}>
            <Ionicons name="mail-outline" size={18} color="#777" />
            <TextInput
              style={styles.input}
              placeholder="example@email.com"
            />
          </View>
        </View>

        {/* Vehicle Information */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vehicle Information</Text>

          <View style={styles.inputBox}>
            <Text style={{ color: '#999', flex: 1 }}>
              Select your vehicle type
            </Text>
            <Ionicons name="chevron-down" size={18} color="#777" />
          </View>

          <Text style={styles.label}>License Plate Number</Text>
          <View style={styles.inputBox}>
            <Ionicons name="car-outline" size={18} color="#777" />
            <TextInput style={styles.input} placeholder="TN 01 AB 1234" />
          </View>

          <Text style={styles.label}>Vehicle Model</Text>
          <View style={styles.inputBox}>
            <Ionicons name="speedometer-outline" size={18} color="#777" />
            <TextInput style={styles.input} placeholder="Honda Activa" />
          </View>
        </View>

        {/* Document Uploads */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Document Uploads</Text>

          <Text style={styles.label}>Driver's License</Text>
          <TouchableOpacity
            style={styles.uploadBox}
            onPress={() => pickDocument(setLicenseDoc)}
          >
            <Ionicons name="document-text-outline" size={24} color="#777" />
            <Text style={styles.uploadText}>
              {licenseDoc ? licenseDoc.name : 'Upload Driver License'}
            </Text>
          </TouchableOpacity>

          <Text style={styles.label}>Vehicle Insurance</Text>
          <TouchableOpacity
            style={styles.uploadBox}
            onPress={() => pickDocument(setInsuranceDoc)}
          >
            <Ionicons name="document-text-outline" size={24} color="#777" />
            <Text style={styles.uploadText}>
              {insuranceDoc ? insuranceDoc.name : 'Upload Insurance'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Banking Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Banking Details</Text>

          <Text style={styles.label}>Bank Name</Text>
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => setShowBankModal(true)}
            style={styles.inputBox}
          >
            <TextInput
              style={styles.input}
              placeholder="Select or type your bank"
              value={bankName}
              onChangeText={setBankName}
            />
            <Ionicons name="chevron-down" size={18} color="#777" />
          </TouchableOpacity>

          <Text style={styles.label}>Account Number</Text>
          <View style={styles.inputBox}>
            <Ionicons name="card-outline" size={18} color="#777" />
            <TextInput
              style={styles.input}
              placeholder="XXXXXXXXXX"
              keyboardType="numeric"
            />
          </View>

          <Text style={styles.label}>IFSC Code</Text>
          <View style={styles.inputBox}>
            <Ionicons name="business-outline" size={18} color="#777" />
            <TextInput
              style={styles.input}
              placeholder="ABCD0123456"
              autoCapitalize="characters"
            />
          </View>
        </View>

        {/* Submit */}
        <TouchableOpacity
  style={styles.submitBtn}
  onPress={() => router.replace('/(delivery)/dashboard')}
>
  <Text style={styles.submitText}>Register & Login</Text>
</TouchableOpacity>


        <View style={{ height: 40 }} />
      </ScrollView>

      {/* BANK SELECTION MODAL */}
      <Modal visible={showBankModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Select Bank</Text>

            <FlatList
              data={BANKS}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.bankItem}
                  onPress={() => {
                    setBankName(item);
                    setShowBankModal(false);
                  }}
                >
                  <Text>{item}</Text>
                </TouchableOpacity>
              )}
            />

            <TouchableOpacity
              style={styles.modalClose}
              onPress={() => setShowBankModal(false)}
            >
              <Text style={{ color: '#4CAF50', fontWeight: '600' }}>
                Close
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

/* ---------- COMPONENTS ---------- */

const Section = ({ title, children }) => (
  <View style={styles.section}>
    <Text style={styles.sectionTitle}>{title}</Text>
    {children}
  </View>
);

const Input = ({ label, icon, ...props }) => (
  <>
    <Text style={styles.label}>{label}</Text>
    <View style={styles.inputBox}>
      <Ionicons name={icon} size={18} color="#777" />
      <TextInput style={styles.input} {...props} />
    </View>
  </>
);

const Dropdown = ({ placeholder }) => (
  <View style={styles.inputBox}>
    <Text style={{ color: '#999', flex: 1 }}>{placeholder}</Text>
    <Ionicons name="chevron-down" size={18} color="#777" />
  </View>
);

const UploadBox = ({ label, onPress, file }) => (
  <>
    <Text style={styles.label}>{label}</Text>
    <TouchableOpacity style={styles.uploadBox} onPress={onPress}>
      <Ionicons name="document-text-outline" size={24} color="#777" />
      <Text style={styles.uploadText}>
        {file ? file.name : `Upload ${label}`}
      </Text>
    </TouchableOpacity>
  </>
);

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 16,
  },

  modalOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.4)',
  justifyContent: 'flex-end',
},

modalBox: {
  backgroundColor: '#fff',
  padding: 16,
  borderTopLeftRadius: 20,
  borderTopRightRadius: 20,
  maxHeight: '60%',
},

modalTitle: {
  fontSize: 16,
  fontWeight: '600',
  marginBottom: 12,
},

bankItem: {
  paddingVertical: 14,
  borderBottomWidth: 1,
  borderColor: '#eee',
},

modalClose: {
  alignItems: 'center',
  paddingVertical: 14,
},


  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
  },

  banner: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    marginBottom: 12,
  },

  bannerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },

  bannerSubtitle: {
    color: '#666',
    marginBottom: 20,
  },

  section: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#eee',
  },

  sectionTitle: {
    fontWeight: '600',
    marginBottom: 12,
  },

  label: {
    fontSize: 13,
    color: '#555',
    marginBottom: 6,
    marginTop: 10,
  },

  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 48,
  },

  input: {
    flex: 1,
    marginLeft: 8,
  },

  uploadBox: {
    height: 70,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#ccc',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },

  uploadText: {
    marginTop: 6,
    color: '#777',
    fontSize: 13,
  },

  submitBtn: {
    backgroundColor: '#4CAF50',
    height: 54,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
  },

  submitText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});