import React from 'react';
import {
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/theme';
import {
  TERMS_LAST_UPDATED,
  TERMS_SECTIONS,
  TERMS_VERSION,
  type TermsTone,
} from '@/constants/legal';
import { PennyWiseLogo } from './PennyWiseLogo';

interface TermsAgreementModalProps {
  visible: boolean;
  onAccept: () => void;
}

const TONE_COLORS: Record<TermsTone, { badge: string; icon: string }> = {
  privacy: { badge: '#D1FAE5', icon: '#059669' },
  disclaimer: { badge: '#FEF3C7', icon: '#D97706' },
  terms: { badge: '#EEF2FF', icon: '#4F46E5' },
};

export default function TermsAgreementModal({
  visible,
  onAccept,
}: TermsAgreementModalProps) {
  const insets = useSafeAreaInsets();
  const bottomPadding = Math.max(insets.bottom, Platform.OS === 'web' ? 24 : 16);

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={false}
      statusBarTranslucent
    >
      <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <PennyWiseLogo size={36} />
            </View>
            <Text style={styles.title}>Welcome to Penny Wise</Text>
            <Text style={styles.subtitle}>
              Please review and agree to our Privacy Notice & Disclaimers before setting up your budget.
            </Text>
            <Text style={styles.meta}>
              Version {TERMS_VERSION} · Last updated {TERMS_LAST_UPDATED}
            </Text>
          </View>

          {/* Scrollable Terms Content */}
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {TERMS_SECTIONS.map((section) => {
              const tone = TONE_COLORS[section.tone];
              return (
                <View key={section.id} style={styles.card}>
                  <View style={styles.cardHeader}>
                    <View style={[styles.badgeIcon, { backgroundColor: tone.badge }]}>
                      <Ionicons name={section.icon} size={17} color={tone.icon} />
                    </View>
                    <Text style={styles.cardTitle}>{section.title}</Text>
                  </View>
                  {section.paragraphs.map((paragraph, index) => (
                    <Text
                      key={paragraph}
                      style={[styles.cardText, index > 0 && styles.cardTextSpaced]}
                    >
                      {paragraph}
                    </Text>
                  ))}
                </View>
              );
            })}
          </ScrollView>

          {/* Bottom Agreement Button Area */}
          <View style={[styles.footer, { paddingBottom: bottomPadding }]}>
            <Text style={styles.agreementNotice}>
              By tapping Agree & Continue you confirm that you have read and accept this Privacy
              Notice, the disclaimers above, and the terms in it.
            </Text>
            <TouchableOpacity
              style={styles.agreeButton}
              onPress={onAccept}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel="Agree to terms and continue"
            >
              <Text style={styles.agreeButtonText}>Agree & Continue</Text>
              <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#EDF6F2',
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 12,
  },
  iconCircle: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderColor: '#CCE2D8',
    borderRadius: 24,
    borderWidth: 1.5,
    height: 64,
    justifyContent: 'center',
    marginBottom: 14,
    width: 64,
    ...THEME.shadow.soft,
  },
  title: {
    color: THEME.colors.textDark,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  subtitle: {
    color: THEME.colors.textSecondary,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 6,
    textAlign: 'center',
  },
  meta: {
    color: THEME.colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
    marginTop: 6,
    textAlign: 'center',
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    gap: 12,
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    borderRadius: THEME.radius.lg,
    borderWidth: 1,
    padding: 16,
    ...THEME.shadow.soft,
  },
  cardHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
    marginBottom: 8,
  },
  badgeIcon: {
    alignItems: 'center',
    borderRadius: 10,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  cardTitle: {
    color: THEME.colors.textDark,
    flex: 1,
    fontSize: 15,
    fontWeight: '800',
  },
  cardText: {
    color: THEME.colors.textSecondary,
    fontSize: 13,
    lineHeight: 19,
  },
  cardTextSpaced: {
    marginTop: 8,
  },
  footer: {
    backgroundColor: '#FFFFFF',
    borderTopColor: '#E2E8F0',
    borderTopWidth: 1,
    paddingHorizontal: 20,
    paddingTop: 14,
  },
  agreementNotice: {
    color: THEME.colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
    lineHeight: 15,
    marginBottom: 12,
    textAlign: 'center',
  },
  agreeButton: {
    alignItems: 'center',
    backgroundColor: THEME.colors.pillDark,
    borderRadius: THEME.radius.full,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    paddingVertical: 15,
    ...THEME.shadow.button,
  },
  agreeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
