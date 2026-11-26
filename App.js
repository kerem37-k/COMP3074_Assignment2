
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
  Modal,
  StatusBar
} from 'react-native';

export default function App() {
  const [screen, setScreen] = useState('Main');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');

  const [pay, setPay] = useState(0);
  const [overtime, setOvertime] = useState(0);
  const [total, setTotal] = useState(0);
  const [tax, setTax] = useState(0);

  function navigate(page) {
    setScreen(page);
    setDrawerOpen(false);
  }

  function calculatePay() {
    const h = Number(hours);
    const r = Number(rate);
    const t = Number(taxRate);

    if (
      hours.trim() === '' ||
      rate.trim() === '' ||
      taxRate.trim() === '' ||
      !Number.isFinite(h) ||
      !Number.isFinite(r) ||
      !Number.isFinite(t) ||
      h < 0 ||
      r < 0 ||
      t < 0 ||
      t > 1
    ) {
      Alert.alert('Error', 'Please enter valid values.');
      return;
    }

    let regularPay = 0;
    let overtimePay = 0;

    if (h <= 40) {
      regularPay = h * r;
    } else {
      regularPay = 40 * r;
      overtimePay = (h - 40) * r * 1.5;
    }

    setPay(regularPay);
    setOvertime(overtimePay);
    setTotal(regularPay + overtimePay);
    setTax(regularPay * t);
  }

  return (
    <View style={styles.app}>
      <View style={styles.header}>
        <Pressable onPress={() => setDrawerOpen(true)}>
          <Text style={styles.menuIcon}>☰</Text>
        </Pressable>
        <Text style={styles.headerTitle}>{screen}</Text>
      </View>

      <Modal
        visible={drawerOpen}
        transparent
        animationType="none"
        onRequestClose={() => setDrawerOpen(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.drawer}>
            <Text style={styles.drawerTitle}>Menu</Text>

            <Pressable
              style={styles.drawerItem}
              onPress={() => navigate('Main')}
            >
              <Text style={styles.text}>Main</Text>
            </Pressable>

            <Pressable
              style={styles.drawerItem}
              onPress={() => navigate('About')}
            >
              <Text style={styles.text}>About</Text>
            </Pressable>
          </View>

          <Pressable
            style={{ flex: 1 }}
            onPress={() => setDrawerOpen(false)}
          />
        </View>
      </Modal>

      {screen === 'Main' ? (
        <ScrollView
          style={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.title}>Pay Calculator</Text>

          <Text>Hours Worked</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter hours worked"
            keyboardType="decimal-pad"
            value={hours}
            onChangeText={setHours}
          />

          <Text>Hourly Rate</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter hourly rate"
            keyboardType="decimal-pad"
            value={rate}
            onChangeText={setRate}
          />

          <Text>Tax Rate</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. 0.13"
            keyboardType="decimal-pad"
            value={taxRate}
            onChangeText={setTaxRate}
          />

          <Button title="Calculate" onPress={calculatePay} />

          <View style={styles.results}>
            <Text style={styles.text}>
              Pay: ${pay.toFixed(2)}
            </Text>

            <Text style={styles.text}>
              Overtime Pay: ${overtime.toFixed(2)}
            </Text>

            <Text style={styles.text}>
              Total Pay: ${total.toFixed(2)}
            </Text>

            <Text style={styles.text}>
              Tax: ${tax.toFixed(2)}
            </Text>
          </View>

          <Button
            title="About"
            onPress={() => navigate('About')}
          />
        </ScrollView>
      ) : (
        <View style={styles.container}>
          <Text style={styles.title}>About</Text>
          <Text style={styles.text}>Name: Kerem Bas</Text>
          <Text style={styles.text}>
            Student ID: 101561777
          </Text>

          <Button
            title="Back to Main"
            onPress={() => navigate('Main')}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: StatusBar.currentHeight || 45,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  menuIcon: {
    fontSize: 25,
    marginRight: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  text: {
    fontSize: 18,
    marginBottom: 15,
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 6,
    padding: 12,
    fontSize: 16,
    marginTop: 5,
    marginBottom: 15,
    backgroundColor: '#fff',
  },
  results: {
    marginTop: 20,
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
  },
  overlay: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  drawer: {
    width: '75%',
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 60,
  },
  drawerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  drawerItem: {
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#f2f2f2',
    borderRadius: 6,
  },
});
