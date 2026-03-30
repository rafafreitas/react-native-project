import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { StyleSheet, Switch, Text, View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { Controller, useForm, type Resolver } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import ReactNativeBiometrics from 'react-native-biometrics';
import Keychain from 'react-native-keychain';

import { Button, Input } from '@src/componentss';
import { theme } from '@src/constants/theme';
import { useNavigation } from '@src/hooks/useNavigation';
import { useAppDispatch, useAppSelector } from '@src/store/hooks';
import { Login } from '@src/services/auth';
import {
  loginAction,
  setBiometric,
} from '@src/store/auth/thunks/login';
import { setFlow } from '@src/store/auth/thunks/flow';

const rnBiometrics = new ReactNativeBiometrics();

interface IValidateBiometric {
  registerCredentials?: boolean;
  continueToLogin?: boolean;
  username?: string;
  password?: string;
}

type FormValues = { username: string; password: string };

export default function LoginForm() {
  const { t } = useTranslation('auth');
  const { replace } = useNavigation();
  const { login, authenticated } = useAppSelector(s => s.auth);
  const dispatch = useAppDispatch();
  const isFocused = useIsFocused();

  const [sensorAvailable, setSensorAvailable] = useState<boolean>();
  const [loading, setLoading] = useState(false);

  const schema = useMemo(
    () =>
      Yup.object({
        email: Yup.string().required(t('required')),
        password: Yup.string().required(t('required')),
      }),
    [t],
  );

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: yupResolver(schema) as unknown as Resolver<FormValues>,
    defaultValues: { username: '', password: '' },
  });

  const verifySensors = useCallback(async () => {
    try {
      const { available, biometryType } =
        await rnBiometrics.isSensorAvailable();
      setSensorAvailable(available && biometryType != null);
    } catch {
      setSensorAvailable(false);
    }
  }, []);

  useEffect(() => {
    verifySensors();
  }, [verifySensors]);

  const submit = async ({ username, password }: FormValues) => {
    try {
      setLoading(true);
      const { data } = await Login({ username, password });
      dispatch(
        loginAction({
          remember: login.biometricsActivated,
          biometricsActivated: login.biometricsActivated,
          customer: data.customer,
          token: data.token,
        }),
      );
      dispatch(setFlow({ flow: 'LOGIN' }));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const saveCredentials = async ({ username, password }: FormValues) => {
    await Keychain.setGenericPassword(username, password);
    const { keysExist } = await rnBiometrics.biometricKeysExist();
    if (!keysExist) {
      await rnBiometrics.createKeys();
    }
  };

  const loginWithBiometrics = async ({
    continueToLogin,
    registerCredentials,
    username,
    password,
  }: IValidateBiometric) => {
    try {
      const { success } = await rnBiometrics.simplePrompt({
        promptMessage: t('biometricPrompt'),
      });

      if (success) {
        if (continueToLogin) {
          const credentials = await Keychain.getGenericPassword();
          if (credentials) {
            await submit({
              username: credentials.username,
              password: credentials.password,
            });
          }
        }

        if (registerCredentials && username && password) {
          await saveCredentials({ username, password });
          await submit({ username, password });
        }
      } else {
        dispatch(setBiometric({ biometricsActivated: false }));
      }
    } catch (e) {
      dispatch(setBiometric({ biometricsActivated: false }));
      console.error(e);
    }
  };

  const startLoginFlow = async (values: FormValues) => {
    const { username, password } = values;

    if (login.biometricsActivated && sensorAvailable) {
      const credentials = await Keychain.getGenericPassword();
      const hasSaved =
        credentials !== false &&
        !!credentials.username &&
        !!credentials.password;

      if (hasSaved) {
        await loginWithBiometrics({ continueToLogin: true });
        return;
      }

      if (username && password) {
        await loginWithBiometrics({
          registerCredentials: true,
          username,
          password,
        });
        return;
      }

      return;
    }

    if (username && password) {
      await submit({ username, password });
    }
  };

  useEffect(() => {
    if (authenticated.isLogged && isFocused) {
      replace('HomeStack');
    }
  }, [authenticated.isLogged, replace]);

  const onBiometricSwitch = useCallback(
    (value: boolean) => {
      dispatch(setBiometric({ biometricsActivated: value }));
    },
    [dispatch],
  );

  return (
    <View style={styles.container}>
     

      <Controller
        control={control}
        name="username"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label={t('usernameLabel')}
            placeholder={t('usernamePlaceholder')}
            autoCapitalize="none"
            autoCorrect={false}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.username?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, onBlur, value } }) => (
          <Input
            label={t('passwordLabel')}
            placeholder={t('passwordPlaceholder')}
            secureTextEntry
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={errors.password?.message}
          />
        )}
      />

      {sensorAvailable ? (
        <View style={styles.bioSwitchRow}>
          <View style={styles.bioSwitchText}>
            <Text style={styles.bioSwitchTitle}>{t('biometricLoginTitle')}</Text>
            <Text style={styles.bioSwitchHint}>
              {t('biometricLoginHint')}
            </Text>
          </View>
          <Switch
            value={login.biometricsActivated}
            onValueChange={onBiometricSwitch}
            trackColor={{
              false: theme.colors.border,
              true: theme.colors.accentMuted,
            }}
            thumbColor={
              login.biometricsActivated
                ? theme.colors.accent
                : '#f4f4f5'
            }
          />
        </View>
      ) : null}

      <View style={styles.actions}>
        <Button
          title={t('continue')}
          loading={loading}
          onPress={() => {}}
        />
      </View>

      {login.biometricsActivated ? (
        <Text style={styles.hint}>{t('hintWithBiometric')}</Text>
      ) : (
        <Text style={styles.hintMuted}>{t('hintWithoutBiometric')}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flex: 1,
  },
  bioSwitchRow: {
    marginBottom: theme.space.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.space.md,
    backgroundColor: theme.colors.surface,
    paddingVertical: theme.space.md,
    paddingHorizontal: theme.space.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
  },
  bioSwitchText: {
    flex: 1,
  },
  bioSwitchTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.text,
  },
  bioSwitchHint: {
    fontSize: 12,
    color: theme.colors.textMuted,
    marginTop: 4,
    lineHeight: 16,
  },
  actions: { marginBottom: theme.space.md },
  hint: {
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.textSecondary,
  },
  hintMuted: {
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.textMuted,
  },
});
