import React, { useEffect, useMemo } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { Button, LanguagePickerButton } from '@src/components';
import { theme } from '@src/constants/theme';
import { useNavigation } from '@src/hooks/useNavigation';
import { useAppDispatch } from '@src/store/hooks';
import { setIsLogged } from '@src/store/auth/thunks/login';

const FEATURE_IDS = ['redux', 'auth', 'biometrics'] as const;

export default function WelcomeScreen() {
  const { t } = useTranslation('welcome');
  const { replace } = useNavigation();
  const dispatch = useAppDispatch();

  const features = useMemo(
    () =>
      FEATURE_IDS.map(id => ({
        id,
        label: t(`features.${id}.label`),
        desc: t(`features.${id}.desc`),
      })),
    [t],
  );

  useEffect(() => {
    dispatch(setIsLogged({ isLogged: false }));
  }, [dispatch]);

  return (
    <View style={styles.root}>
      <View style={styles.heroBg} />
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.topMeta}>
            <View style={styles.pill}>
              <Text style={styles.pillText}>{t('pillText')}</Text>
            </View>
            <LanguagePickerButton />
          </View>

          <View style={styles.logoMark}>
            <Text style={styles.logoLetter}>M</Text>
          </View>

          <Text style={styles.kicker}>{t('kicker')}</Text>
          <Text style={styles.title}>
            {t('titlePrefix')}
            <Text style={styles.titleAccent}>{t('titleAccent')}</Text>
          </Text>
          <Text style={styles.subtitle}>{t('subtitle')}</Text>

          <View style={styles.featureGrid}>
            {features.map(item => (
              <View key={item.id} style={styles.featureCard}>
                <Text style={styles.featureLabel}>{item.label}</Text>
                <Text style={styles.featureDesc}>{item.desc}</Text>
              </View>
            ))}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <Button
            title={t('continue')}
            onPress={() => replace('LoginStack' as 'AuthStack')}
            style={styles.cta}
          />
          <Text style={styles.footerHint}>{t('footerHint')}</Text>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.bg,
  },
  heroBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '42%',
    backgroundColor: theme.colors.bgElevated,
    borderBottomLeftRadius: theme.radius.xl,
    borderBottomRightRadius: theme.radius.xl,
  },
  safe: {
    flex: 1,
  },
  scroll: {
    paddingHorizontal: theme.space.lg,
    paddingBottom: theme.space.xl,
  },
  topMeta: {
    marginTop: theme.space.md,
    marginBottom: theme.space.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.space.sm,
  },
  pill: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.space.sm,
    paddingVertical: 6,
    borderRadius: theme.radius.full,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  pillText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.colors.textSecondary,
    letterSpacing: 0.3,
  },
  logoMark: {
    width: 72,
    height: 72,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.space.lg,
    ...theme.shadow.soft,
  },
  logoLetter: {
    fontSize: 32,
    fontWeight: '800',
    color: '#fff',
  },
  kicker: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    marginBottom: theme.space.xs,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: theme.colors.text,
    lineHeight: 40,
    marginBottom: theme.space.md,
    letterSpacing: -0.5,
  },
  titleAccent: {
    color: theme.colors.accent,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: theme.colors.textSecondary,
    marginBottom: theme.space.xl,
  },
  featureGrid: {
    gap: theme.space.sm,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.surface,
    paddingVertical: theme.space.md,
    paddingHorizontal: theme.space.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  featureLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
  },
  featureDesc: {
    fontSize: 14,
    color: theme.colors.textMuted,
  },
  footer: {
    paddingHorizontal: theme.space.lg,
    paddingBottom: theme.space.md,
    paddingTop: theme.space.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.border,
    backgroundColor: theme.colors.bg,
  },
  cta: {
    width: '100%',
  },
  footerHint: {
    textAlign: 'center',
    fontSize: 12,
    color: theme.colors.textMuted,
    marginTop: theme.space.sm,
  },
});
