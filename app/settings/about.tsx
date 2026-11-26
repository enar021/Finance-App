import React, { type ComponentProps } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '@/constants/theme';
import { TERMS_LAST_UPDATED, TERMS_SECTIONS, TERMS_VERSION } from '@/constants/legal';

export default function AboutSettingsScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['left', 'right', 'bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.intro}>Penny Wise Personal Finance</Text>
        <Text style={styles.meta}>
          Privacy notice and terms · version {TERMS_VERSION} · last updated {TERMS_LAST_UPDATED}
        </Text>
        {TERMS_SECTIONS.map((section) => (
          <InfoCard
            key={section.id}
            icon={section.icon}
            title={section.title}
            paragraphs={section.paragraphs}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoCard({
  icon,
  title,
  paragraphs,
}: {
  icon: ComponentProps<typeof Ionicons>['name'];
  title: string;
  paragraphs: string[];
}) {
  return (
    <View style={styles.infoCard}>
      <View style={styles.infoHeading}>
        <Ionicons name={icon} size={18} color={THEME.colors.pillDark} />
        <Text style={styles.infoTitle}>{title}</Text>
      </View>
      {paragraphs.map((paragraph, index) => (
        <Text key={paragraph} style={[styles.infoBody, index > 0 && styles.infoBodySpaced]}>
          {paragraph}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: THEME.colors.background },
  content: { gap: 13, padding: 20, paddingBottom: 36 },
  intro: { color: THEME.colors.textSecondary, fontSize: 14, marginBottom: 3 },
  meta: { color: THEME.colors.textMuted, fontSize: 12, marginBottom: 3 },
  infoCard: {
    backgroundColor: THEME.colors.white,
    borderColor: '#E2E8F0',
    borderRadius: THEME.radius.lg,
    borderWidth: 1,
    padding: 16,
  },
  infoHeading: { alignItems: 'center', flexDirection: 'row', gap: 9, marginBottom: 8 },
  infoTitle: { color: THEME.colors.textDark, flex: 1, fontSize: 14, fontWeight: '800' },
  infoBody: { color: THEME.colors.textSecondary, fontSize: 13, lineHeight: 19 },
  infoBodySpaced: { marginTop: 8 },
});
