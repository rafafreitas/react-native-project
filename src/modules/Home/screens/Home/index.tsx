import React, { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { Card, LanguagePickerButton } from '@src/components';
import { theme } from '@src/constants/theme';
import { useNavigation } from '@src/hooks/useNavigation';
import { useAppDispatch, useAppSelector } from '@src/store/hooks';
import { logoutAction } from '@src/store/auth/thunks/logout';

export default function HomeScreen() {
  const { t } = useTranslation('home');
  const { replace } = useNavigation();
  const dispatch = useAppDispatch();
  const customer = useAppSelector(
    s => s.auth.authenticated.session.customer,
  );

  const initial = useMemo(() => {
    const u = customer?.username?.trim();
    if (!u) {
      return '?';
    }
    return u.charAt(0).toUpperCase();
  }, [customer?.username]);

  const handleLogout = () => {
    dispatch(logoutAction());
    replace('WelcomeStack');
  };

  return (
    <View style={styles.root}>
      <View style={styles.hero}>
        <SafeAreaView edges={['top']} style={styles.heroSafe}>
          <View style={styles.heroTopRow}>
            <View style={styles.heroTextCol}>
              <Text style={styles.heroLabel}>{t('heroLabel')}</Text>
              <Text style={styles.heroTitle}>
                {t('heroGreeting')}
                {customer?.username ? `, ${customer.username}` : ''}
              </Text>
              <Text style={styles.heroSub}>{t('heroSubMissingKey')}</Text>
            </View>
            <LanguagePickerButton variant="onAccent" />
          </View>
        </SafeAreaView>
      </View>

      <SafeAreaView style={styles.bodySafe} edges={['bottom']}>
        <View style={styles.floatingCardWrap}>
          <Card style={styles.profileCard} elevated>
            <View style={styles.avatarRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{initial}</Text>
              </View>
              <View style={styles.avatarMeta}>
                <Text style={styles.name}>
                  {customer?.username ?? t('defaultUserName')}
                </Text>
                <Text style={styles.role}>{t('role')}</Text>
              </View>
            </View>
            
          </Card>

          <View style={styles.hintCard}>
            <Text style={[styles.hintTitle, styles.hintTitleFont]}>
              {t('hintTitle')}
            </Text>
            <Text style={styles.hintBody}>{t('hintBody')}</Text>
          </View>

          <Pressable
            onPress={handleLogout}
            style={({ pressed }) => [
              styles.logoutBtn,
              pressed && styles.logoutPressed,
            ]}
          >
            <Text style={styles.logoutText}>{t('logout')}</Text>
          </Pressable>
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
  hero: {
    backgroundColor: theme.colors.accent,
    paddingBottom: theme.space.xxl + 8,
    borderBottomLeftRadius: theme.radius.xl,
    borderBottomRightRadius: theme.radius.xl,
    ...theme.shadow.soft,
    zIndex: 2,
  },
  heroSafe: {
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.sm,
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: theme.space.md,
  },
  heroTextCol: {
    flex: 1,
    minWidth: 0,
  },
  heroLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.accentMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: theme.space.xs,
  },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: -0.5,
    lineHeight: 34,
  },
  heroSub: {
    marginTop: theme.space.sm,
    fontSize: 15,
    color: 'rgba(255,255,255,0.85)',
  },
  bodySafe: {
    flex: 1,
    marginTop: -theme.space.xxl,
    zIndex: 1,
  },
  floatingCardWrap: {
    flex: 1,
    paddingHorizontal: theme.space.lg,
    gap: theme.space.md,
  },
  profileCard: {
    marginBottom: 0,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.space.md,
    borderWidth: 2,
    borderColor: theme.colors.accentMuted,
  },
  avatarText: {
    fontSize: 22,
    fontWeight: '800',
    color: theme.colors.accent,
  },
  avatarMeta: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
  },
  role: {
    fontSize: 14,
    color: theme.colors.textMuted,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surfaceMuted,
    borderRadius: theme.radius.md,
    paddingVertical: theme.space.md,
    paddingHorizontal: theme.space.lg,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 36,
    backgroundColor: theme.colors.border,
  },
  statValue: {
    fontSize: 16,
    fontWeight: '800',
    color: theme.colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: theme.colors.textMuted,
    marginTop: 4,
    fontWeight: '600',
  },
  hintCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    padding: theme.space.md,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  hintTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.colors.accent,
    marginBottom: theme.space.xs,
  },
  hintTitleFont: {
    fontFamily: 'TrainingMissingFont',
  },
  hintBody: {
    fontSize: 14,
    lineHeight: 20,
    color: theme.colors.textSecondary,
  },
  logoutBtn: {
    alignItems: 'center',
    paddingVertical: theme.space.md,
    marginTop: theme.space.sm,
  },
  logoutPressed: {
    opacity: 0.7,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.textSecondary,
  },
});
