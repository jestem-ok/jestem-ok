import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Linking,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Contact = {
  id: string;
  name: string;
  rel: string;
  phone: string;
};

type SavedData = {
  contacts: Contact[];
  confirmedAt: string | null;
};

type Screen = "today" | "done" | "contacts";

const STORAGE_KEY = "jestem-ok-v1";
const USER_NAME = "Mario";

const DEFAULT_CONTACTS: Contact[] = [
  { id: "1", name: "Anna", rel: "Córka", phone: "500 123 456" },
  { id: "2", name: "Piotr", rel: "Syn", phone: "501 234 567" },
];

const NOTE =
  "Wersja pokazowa. Aplikacja nie wysyła powiadomień ani automatycznie nie wzywa pomocy.";

function sameDay(dateA: Date, dateB: Date) {
  return (
    dateA.getFullYear() === dateB.getFullYear() &&
    dateA.getMonth() === dateB.getMonth() &&
    dateA.getDate() === dateB.getDate()
  );
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length > 1) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return name.trim().slice(0, 2).toUpperCase();
}

function formatLongDate(date: Date) {
  const value = date.toLocaleDateString("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function formatDate(date: Date) {
  return date.toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
  });
}

function formatTime(date: Date) {
  return date.toLocaleTimeString("pl-PL", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Index() {
  const [screen, setScreen] = useState<Screen>("today");
  const [contacts, setContacts] = useState<Contact[]>(
    DEFAULT_CONTACTS
  );
  const [confirmedAt, setConfirmedAt] = useState<string | null>(null);
  const [isAddModalVisible, setAddModalVisible] = useState(false);
  const [newName, setNewName] = useState("");
  const [newRelation, setNewRelation] = useState("");
  const [newPhone, setNewPhone] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);

  // Wczytanie zapisanych danych po uruchomieniu aplikacji.
  useEffect(() => {
    async function loadData() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);

        if (saved) {
          const parsed: SavedData = JSON.parse(saved);

          setContacts(
            parsed.contacts?.length ? parsed.contacts : DEFAULT_CONTACTS
          );
          setConfirmedAt(parsed.confirmedAt || null);
        }
      } catch (error) {
        console.warn("Nie udało się wczytać danych:", error);
      } finally {
        setIsLoaded(true);
      }
    }

    loadData();
  }, []);

  // Zapisywanie kontaktów i potwierdzenia na urządzeniu.
  useEffect(() => {
    if (!isLoaded) return;

    const data: SavedData = { contacts, confirmedAt };

    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch((error) =>
      console.warn("Nie udało się zapisać danych:", error)
    );
  }, [contacts, confirmedAt, isLoaded]);

  const todayConfirmation = useMemo(() => {
    if (!confirmedAt) return null;

    const date = new Date(confirmedAt);
    if (Number.isNaN(date.getTime())) return null;

    return sameDay(date, new Date()) ? date : null;
  }, [confirmedAt]);

  function confirmToday() {
    const now = new Date().toISOString();
    setConfirmedAt(now);
    setScreen("done");
  }

  function goHome() {
    setScreen("today");
  }

  function addContact() {
    const name = newName.trim();
    const phone = newPhone.trim();

    if (!name || !phone) {
      Alert.alert(
        "Uzupełnij dane",
        "Podaj imię i nazwisko oraz numer telefonu."
      );
      return;
    }

    const contact: Contact = {
      id: `${Date.now()}`,
      name,
      rel: newRelation.trim(),
      phone,
    };

    setContacts((current) => [...current, contact]);
    setNewName("");
    setNewRelation("");
    setNewPhone("");
    setAddModalVisible(false);
  }

  function callContact(contact: Contact) {
    const phoneNumber = contact.phone.replace(/[^\d+]/g, "");

    Alert.alert(
      `Zadzwoń do ${contact.name}`,
      `Czy chcesz otworzyć aplikację telefonu i zadzwonić pod numer ${contact.phone}?`,
      [
        { text: "Anuluj", style: "cancel" },
        {
          text: "Zadzwoń",
          onPress: async () => {
            try {
              await Linking.openURL(`tel:${phoneNumber}`);
            } catch {
              Alert.alert(
                "Nie można wykonać połączenia",
                "Na tym urządzeniu nie udało się otworzyć aplikacji telefonu."
              );
            }
          },
        },
      ]
    );
  }

  function renderHeader() {
    return (
      <View style={styles.header}>
        <Pressable style={styles.brand} onPress={goHome}>
          <View style={styles.logo}>
            <Text style={styles.logoHeart}>♥</Text>
          </View>
          <Text style={styles.brandText}>JESTEM OK</Text>
        </Pressable>
      </View>
    );
  }

  function renderToday() {
    return (
      <View>
        <Text style={styles.heading}>Dzień dobry, {USER_NAME}</Text>
        <Text style={styles.dateText}>{formatLongDate(new Date())}</Text>

        <View style={[styles.card, styles.todayCard]}>
          <Text style={styles.sectionHeading}>Jak się dziś czujesz?</Text>
          <Text style={styles.subtitle}>
            Jeśli wszystko w porządku, naciśnij przycisk poniżej.
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.okButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={confirmToday}
          >
            <Text style={styles.checkIcon}>✓</Text>
            <Text style={styles.okButtonText}>Jestem OK</Text>
          </Pressable>

          <Text
            style={[
              styles.statusText,
              todayConfirmation && styles.statusSuccess,
            ]}
          >
            {todayConfirmation
              ? `Dziś potwierdzono o ${formatTime(todayConfirmation)}`
              : "Dziś jeszcze nie potwierdzono"}
          </Text>
        </View>

        <View style={styles.helpSection}>
          <Text style={styles.sectionHeading}>Potrzebujesz pomocy?</Text>
          <Text style={styles.subtitle}>
            Wybierz bliską osobę do rozmowy.
          </Text>

          <Pressable
            style={({ pressed }) => [
              styles.outlineButton,
              pressed && styles.buttonPressed,
            ]}
            onPress={() => setScreen("contacts")}
          >
            <Text style={styles.buttonIcon}>☎</Text>
            <Text style={styles.outlineButtonText}>
              Skontaktuj się z bliskim
            </Text>
          </Pressable>
        </View>

        <Text style={styles.note}>{NOTE}</Text>
      </View>
    );
  }

  function renderDone() {
    const date = todayConfirmation || new Date();

    return (
      <View style={styles.doneContainer}>
        <View style={styles.successBadge}>
          <Text style={styles.successCheck}>✓</Text>
        </View>

        <Text style={styles.doneHeading}>Dziękujemy, {USER_NAME}!</Text>
        <Text style={styles.doneSubtitle}>
          Twoje „Jestem OK” jest zapisane na dziś w aplikacji.
        </Text>

        <View style={[styles.card, styles.confirmedCard]}>
          <View style={styles.confirmedTitleRow}>
            <Text style={styles.confirmedIcon}>✓</Text>
            <Text style={styles.confirmedTitle}>Dziś potwierdzono</Text>
          </View>
          <Text style={styles.confirmedDate}>
            {formatDate(date)} • godz. {formatTime(date)}
          </Text>
        </View>

        <Text style={styles.goodbye}>
          Na dziś to wszystko. Do zobaczenia jutro!
        </Text>

        <Pressable
          style={({ pressed }) => [
            styles.solidButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={goHome}
        >
          <Text style={styles.buttonIconLight}>⌂</Text>
          <Text style={styles.solidButtonText}>
            Wróć do ekranu głównego
          </Text>
        </Pressable>

        <Text style={styles.note}>{NOTE}</Text>
      </View>
    );
  }

  function renderContacts() {
    return (
      <View>
        <Text style={styles.heading}>Twoi bliscy</Text>
        <Text style={styles.subtitle}>
          Osoby, którym ufasz. Wybierz, do kogo chcesz zadzwonić.
        </Text>

        <View style={styles.contactsList}>
          {contacts.map((contact) => (
            <View key={contact.id} style={[styles.card, styles.contactCard]}>
              <View style={styles.contactTopRow}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {getInitials(contact.name)}
                  </Text>
                </View>

                <View style={styles.contactDetails}>
                  <Text style={styles.contactName}>{contact.name}</Text>
                  {!!contact.rel && (
                    <Text style={styles.contactRelation}>
                      {contact.rel}
                    </Text>
                  )}
                </View>
              </View>

              <Text style={styles.phoneNumber}>{contact.phone}</Text>

              <Pressable
                style={({ pressed }) => [
                  styles.outlineButton,
                  styles.contactCallButton,
                  pressed && styles.buttonPressed,
                ]}
                onPress={() => callContact(contact)}
              >
                <Text style={styles.buttonIcon}>☎</Text>
                <Text style={styles.outlineButtonText}>
                  Zadzwoń: {contact.name.split(" ")[0]}
                </Text>
              </Pressable>
            </View>
          ))}
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.outlineButton,
            styles.addButton,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => setAddModalVisible(true)}
        >
          <Text style={styles.buttonIcon}>＋</Text>
          <Text style={styles.outlineButtonText}>Dodaj bliską osobę</Text>
        </Pressable>

        <Text style={styles.note}>{NOTE}</Text>
      </View>
    );
  }

  function renderBottomNavigation() {
    return (
      <View style={styles.bottomNav}>
        <Pressable
          style={[
            styles.tab,
            screen !== "contacts" && styles.activeTab,
          ]}
          onPress={goHome}
        >
          <Text style={styles.tabIcon}>⌂</Text>
          <Text
            style={[
              styles.tabText,
              screen !== "contacts" && styles.activeTabText,
            ]}
          >
            Dzisiaj
          </Text>
        </Pressable>

        <Pressable
          style={[
            styles.tab,
            screen === "contacts" && styles.activeTab,
          ]}
          onPress={() => setScreen("contacts")}
        >
          <Text style={styles.tabIcon}>♧</Text>
          <Text
            style={[
              styles.tabText,
              screen === "contacts" && styles.activeTabText,
            ]}
          >
            Bliscy
          </Text>
        </Pressable>
      </View>
    );
  }

  function renderAddContactModal() {
    return (
      <Modal
        visible={isAddModalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setAddModalVisible(false)}
      >
        <KeyboardAvoidingView
          style={styles.modalOverlay}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <Pressable
            style={[StyleSheet.absoluteFill, styles.modalBackdrop]}
            onPress={() => setAddModalVisible(false)}
          />

          <View style={styles.modalSheet}>
            <ScrollView
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <Text style={styles.modalTitle}>Dodaj bliską osobę</Text>

              <Text style={styles.inputLabel}>Imię i nazwisko</Text>
              <TextInput
                style={styles.textInput}
                value={newName}
                onChangeText={setNewName}
                placeholder="np. Jan Kowalski"
                placeholderTextColor="#9a9f99"
                maxLength={40}
                autoCapitalize="words"
              />

              <Text style={styles.inputLabel}>Kim jest dla Ciebie?</Text>
              <TextInput
                style={styles.textInput}
                value={newRelation}
                onChangeText={setNewRelation}
                placeholder="np. Wnuk, Sąsiadka"
                placeholderTextColor="#9a9f99"
                maxLength={30}
                autoCapitalize="sentences"
              />

              <Text style={styles.inputLabel}>Numer telefonu</Text>
              <TextInput
                style={styles.textInput}
                value={newPhone}
                onChangeText={setNewPhone}
                placeholder="np. 502 345 678"
                placeholderTextColor="#9a9f99"
                keyboardType="phone-pad"
                maxLength={20}
              />

              <View style={styles.modalButtons}>
                <Pressable
                  style={[styles.outlineButton, styles.modalButton]}
                  onPress={() => setAddModalVisible(false)}
                >
                  <Text style={styles.outlineButtonText}>Anuluj</Text>
                </Pressable>

                <Pressable
                  style={[styles.solidButton, styles.modalButton]}
                  onPress={addContact}
                >
                  <Text style={styles.solidButtonText}>Zapisz</Text>
                </Pressable>
              </View>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    );
  }

  if (!isLoaded) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Ładowanie aplikacji...</Text>
        </View>
      </SafeAreaView>
    );
  }
    return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: '#f7f6f2' }]}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.app}>
        {renderHeader()}
        <ScrollView
          style={styles.main}
          contentContainerStyle={styles.mainContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {screen === "today" && renderToday()}
          {screen === "done" && renderDone()}
          {screen === "contacts" && renderContacts()}
        </ScrollView>
        {renderBottomNavigation()}
      </View>
      {renderAddContactModal()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f7f6f2",
  },
  app: {
    flex: 1,
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
    backgroundColor: "#f7f6f2",
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 28,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    alignSelf: "flex-start",
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "#e3eee6",
    alignItems: "center",
    justifyContent: "center",
  },
  logoHeart: {
    color: "#256a47",
    fontSize: 22,
  },
  brandText: {
    color: "#256a47",
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.3,
  },
  main: {
    flex: 1,
  },
  mainContent: {
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  heading: {
    color: "#26302b",
    fontSize: 34,
    fontWeight: "400",
    lineHeight: 41,
    letterSpacing: -0.4,
  },
  dateText: {
    color: "#6f766f",
    fontSize: 17,
    marginTop: 8,
  },
  subtitle: {
    color: "#6f766f",
    fontSize: 18,
    lineHeight: 27,
    marginTop: 10,
  },
  sectionHeading: {
    color: "#26302b",
    fontSize: 24,
    fontWeight: "400",
    lineHeight: 30,
  },
  card: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e6e4de",
    borderRadius: 24,
    padding: 20,
  },
  todayCard: {
    marginTop: 34,
    paddingBottom: 18,
  },
  okButton: {
    minHeight: 104,
    borderRadius: 14,
    backgroundColor: "#256a47",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 22,
    marginTop: 18,
    marginBottom: 14,
  },
  checkIcon: {
    color: "#ffffff",
    fontSize: 54,
    fontWeight: "300",
  },
  okButtonText: {
    color: "#ffffff",
    fontSize: 29,
    fontWeight: "600",
  },
  buttonPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.985 }],
  },
  statusText: {
    color: "#6f766f",
    fontSize: 15,
    textAlign: "center",
  },
  statusSuccess: {
    color: "#256a47",
    fontWeight: "600",
  },
  helpSection: {
    marginTop: 30,
  },
  outlineButton: {
    minHeight: 64,
    borderRadius: 16,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e6e4de",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingHorizontal: 12,
  },
  buttonIcon: {
    color: "#256a47",
    fontSize: 25,
  },
  outlineButtonText: {
    color: "#256a47",
    fontSize: 18,
    fontWeight: "600",
    textAlign: "center",
  },
  note: {
    color: "#6f766f",
    fontSize: 14,
    lineHeight: 21,
    marginTop: 30,
  },
  doneContainer: {
    alignItems: "stretch",
  },
  successBadge: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: "#e3eee6",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 26,
  },
  successCheck: {
    color: "#256a47",
    fontSize: 66,
    fontWeight: "300",
  },
  doneHeading: {
    color: "#26302b",
    fontSize: 38,
    fontWeight: "400",
    textAlign: "center",
  },
  doneSubtitle: {
    color: "#26302b",
    fontSize: 21,
    lineHeight: 30,
    textAlign: "center",
    marginTop: 14,
    marginBottom: 30,
  },
  confirmedCard: {
    paddingHorizontal: 26,
    paddingVertical: 26,
  },
  confirmedTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  confirmedIcon: {
    color: "#256a47",
    fontSize: 29,
  },
  confirmedTitle: {
    color: "#256a47",
    fontSize: 25,
    fontWeight: "500",
    flexShrink: 1,
  },
  confirmedDate: {
    color: "#26302b",
    fontSize: 19,
    marginTop: 16,
  },
  goodbye: {
    color: "#26302b",
    fontSize: 22,
    lineHeight: 31,
    textAlign: "center",
    marginVertical: 28,
  },
  solidButton: {
    minHeight: 72,
    borderRadius: 16,
    backgroundColor: "#256a47",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    paddingHorizontal: 12,
  },
  buttonIconLight: {
    color: "#ffffff",
    fontSize: 29,
  },
  solidButtonText: {
    color: "#ffffff",
    fontSize: 19,
    fontWeight: "600",
    textAlign: "center",
  },
  contactsList: {
    marginTop: 22,
  },
  contactCard: {
    paddingTop: 20,
    paddingBottom: 18,
    paddingHorizontal: 20,
    borderRadius: 26,
    marginBottom: 18,
  },
  contactTopRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#e3eee6",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#256a47",
    fontSize: 20,
    fontWeight: "700",
  },
  contactDetails: {
    flex: 1,
  },
  contactName: {
    color: "#26302b",
    fontSize: 25,
    lineHeight: 30,
  },
  contactRelation: {
    color: "#6f766f",
    fontSize: 16,
    marginTop: 5,
  },
  phoneNumber: {
    color: "#26302b",
    fontSize: 22,
    marginTop: 16,
    marginBottom: 14,
    letterSpacing: 0.2,
  },
  contactCallButton: {
    minHeight: 62,
  },
  addButton: {
    marginTop: 6,
  },
  bottomNav: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderTopColor: "#e6e4de",
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: Platform.OS === "ios" ? 12 : 12,
    gap: 12,
  },
  tab: {
    flex: 1,
    height: 68,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  activeTab: {
    backgroundColor: "#e3eee6",
  },
  tabIcon: {
    color: "#4d554f",
    fontSize: 25,
  },
  tabText: {
    color: "#4d554f",
    fontSize: 16,
  },
  activeTabText: {
    color: "#256a47",
    fontWeight: "700",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modalBackdrop: {
    backgroundColor: "rgba(20, 28, 23, 0.45)",
  },
  modalSheet: {
    backgroundColor: "#f7f6f2",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 24,
    paddingTop: 26,
    paddingBottom: Platform.OS === "ios" ? 30 : 24,
    maxHeight: "90%",
  },
  modalTitle: {
    color: "#26302b",
    fontSize: 25,
    fontWeight: "400",
    marginBottom: 20,
  },
  inputLabel: {
    color: "#6f766f",
    fontSize: 15,
    marginBottom: 6,
    marginTop: 10,
  },
  textInput: {
    height: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e6e4de",
    backgroundColor: "#ffffff",
    paddingHorizontal: 16,
    color: "#26302b",
    fontSize: 18,
  },
  modalButtons: {
    flexDirection: "row",
    gap: 12,
    marginTop: 22,
  },
  modalButton: {
    flex: 1,
    minHeight: 60,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingText: {
    color: "#6f766f",
    fontSize: 17,
  },
});
