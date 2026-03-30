import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';
import ReactNativeBiometrics from 'react-native-biometrics';
import Keychain from 'react-native-keychain';

import { Card } from '@src/components';
import { theme } from '@src/constants/theme';
import { sleep } from '@src/helpers/sleep';
import { LoginForm } from '@src/modules/Auth/components';
import { useNavigation } from '@src/hooks/useNavigation';
import { useAppDispatch, useAppSelector } from '@src/store/hooks';
import { Login } from '@src/services/auth';
import { loginAction, setBiometric } from '@src/store/auth/thunks/login';
import { setFlow } from '@src/store/auth/thunks/flow';
import { store } from '@src/store';

const rnBiometrics = new ReactNativeBiometrics();

interface FormFields {
  username: string;
  password: string;
}

export default function LoginScreen() {
  const { t } = useTranslation('auth');
  const { replace } = useNavigation();
  const [startLoginFlow, setStartLoginFlow] = useState(false);
  const [sensorAvailable, setSensorAvailable] = useState<boolean>();
  const isFocused = useIsFocused();

  const { authenticated } = useAppSelector(s => s.auth);
  const dispatch = useAppDispatch();

  const verifySensors = useCallback(async () => {
    try {
      const { available, biometryType } =
        await rnBiometrics.isSensorAvailable();
      setSensorAvailable(available && biometryType != null);
    } catch (e) {
      console.error(e);
      setSensorAvailable(false);
    }
  }, []);

  useEffect(() => {
    verifySensors();
  }, [verifySensors]);

  const submit = useCallback(
    async ({ username, password }: FormFields) => {
      try {
        const { data } = await Login({ username, password });
        const { biometricsActivated } = store.getState().auth.login;
        dispatch(
          loginAction({
            remember: true,
            biometricsActivated,
            customer: data.customer,
            token: data.token,
          }),
        );
        dispatch(setFlow({ flow: 'LOGIN' }));
      } catch (e) {
        console.error(e);
      }
    },
    [dispatch],
  );

  const loginWithBiometrics = useCallback(async () => {
    try {
      const { success } = await rnBiometrics.simplePrompt({
        promptMessage: t('biometricPrompt'),
      });

      if (success) {
        const credentials = await Keychain.getGenericPassword();
        if (credentials) {
          await submit({
            username: credentials.username,
            password: credentials.password,
          });
        } else {
          setStartLoginFlow(true);
          dispatch(setBiometric({ biometricsActivated: false }));
        }
      } else {
        dispatch(setBiometric({ biometricsActivated: false }));
        setStartLoginFlow(true);
      }
    } catch (e) {
      dispatch(setBiometric({ biometricsActivated: false }));
      setStartLoginFlow(true);
      console.error(e);
    }
  }, [dispatch, submit, t]);

  useEffect(() => {
    if (!isFocused || startLoginFlow || sensorAvailable === undefined) {
      return undefined;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      if (cancelled) {
        return;
      }
      const wantsBiometric = store.getState().auth.login.biometricsActivated;
      if (wantsBiometric && sensorAvailable) {
        await loginWithBiometrics();
      } else {
        await sleep(400);
        if (!cancelled) {
          setStartLoginFlow(true);
        }
      }
    }, 500);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [isFocused, startLoginFlow, sensorAvailable, loginWithBiometrics]);

  useEffect(() => {
    if (authenticated.isLogged && isFocused && !startLoginFlow) {
      replace('HomeStack');
    }
  }, [authenticated.isLogged, isFocused, replace, startLoginFlow]);

  return (
    <View style={styles.root}>
      <View style={styles.heroBg} />
      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.brandMark}>
              <Text style={styles.brandLetter}>M</Text>
            </View>
            <View>
              <Text style={styles.brandName}>{t('brandName')}</Text>
              <Text style={styles.brandTag}>{t('brandTag')}</Text>
            </View>
          </View>
        </View>

        {startLoginFlow ? (
          <View style={styles.sheet}>
            <Card style={styles.card} elevated>
              <Text style={styles.eyebrow}>{t('eyebrow')}</Text>
              <Text style={styles.title}>{t('loginTitle')}</Text>
              <Text style={styles.subtitle}>{t('loginSubtitle')}</Text>
              <LoginForm />
            </Card>
          </View>
        ) : (
          <View style={styles.loadingArea}>
            <View style={styles.loadingCard}>
              <ActivityIndicator
                size="large"
                color={theme.colors.accent}
              />
              <Text style={styles.loadingTitle}>{t('loadingTitle')}</Text>
              <Text style={styles.loadingSub}>{t('loadingSub')}</Text>
            </View>
          </View>
        )}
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
    height: '36%',
    backgroundColor: theme.colors.bgElevated,
    borderBottomLeftRadius: theme.radius.xl,
    borderBottomRightRadius: theme.radius.xl,
  },
  safe: {
    flex: 1,
  },
  header: {
    paddingHorizontal: theme.space.lg,
    paddingTop: theme.space.sm,
    paddingBottom: theme.space.md,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.space.md,
  },
  brandMark: {
    width: 48,
    height: 48,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandLetter: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '800',
  },
  brandName: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
  },
  brandTag: {
    fontSize: 13,
    color: theme.colors.textMuted,
    marginTop: 2,
  },
  sheet: {
    flex: 1,
    paddingHorizontal: theme.space.lg,
  },
  card: {
    flex: 1,
    marginBottom: theme.space.lg,
    borderTopLeftRadius: theme.radius.xl,
    borderTopRightRadius: theme.radius.xl,
    borderBottomLeftRadius: theme.radius.lg,
    borderBottomRightRadius: theme.radius.lg,
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: '700',
    color: theme.colors.accent,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: theme.space.xs,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: theme.colors.text,
    letterSpacing: -0.3,
    marginBottom: theme.space.sm,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: theme.colors.textSecondary,
    marginBottom: theme.space.lg,
  },
  loadingArea: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: theme.space.xl,
  },
  loadingCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.space.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    ...theme.shadow.card,
  },
  loadingTitle: {
    marginTop: theme.space.lg,
    fontSize: 17,
    fontWeight: '700',
    color: theme.colors.text,
  },
  loadingSub: {
    marginTop: theme.space.xs,
    fontSize: 14,
    color: theme.colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
});
