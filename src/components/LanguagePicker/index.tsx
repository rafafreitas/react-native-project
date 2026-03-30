import React, { useCallback, useState } from 'react';
import {
  Image,
  type ImageSourcePropType,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useTranslation } from 'react-i18next';

import { theme } from '@src/constants/theme';
import { useAppDispatch, useAppSelector } from '@src/store/hooks';
import { setLanguage } from '@src/store/config/thunks/language';
import type { ILanguages } from '@src/store/interfaces/IConfig';

const FLAG_USA = require('@src/assets/flags/usa.png');
const FLAG_BRAZIL = require('@src/assets/flags/brazil.png');
const FLAG_SPAIN = require('@src/assets/flags/spain.png');

const OPTIONS: {
  code: ILanguages;
  labelKey: 'languagePt' | 'languageEn' | 'languageEs';
  flag: ImageSourcePropType;
}[] = [
  { code: 'en', labelKey: 'languageEn', flag: FLAG_USA },
  { code: 'pt', labelKey: 'languagePt', flag: FLAG_BRAZIL },
  { code: 'es', labelKey: 'languageEs', flag: FLAG_SPAIN },
];

const FLAG_BY_LANGUAGE: Record<ILanguages, ImageSourcePropType> = {
  en: FLAG_USA,
  pt: FLAG_BRAZIL,
  es: FLAG_SPAIN,
};

export type LanguagePickerButtonProps = {
  variant?: 'default' | 'onAccent';
};

export function LanguagePickerButton({
  variant = 'default',
}: LanguagePickerButtonProps) {
  const { t } = useTranslation('default');
  const language = useAppSelector(s => s.config.language);
  const [visible, setVisible] = useState(false);
  const flagSource = FLAG_BY_LANGUAGE[language];

  return (
    <>
      <Pressable
        onPress={() => setVisible(true)}
        style={({ pressed }) => [
          styles.trigger,
          variant === 'default' ? styles.triggerDefault : styles.triggerOnAccent,
          pressed && styles.triggerPressed,
        ]}
        accessibilityRole="button"
        accessibilityLabel={t('languageTrigger')}
      >
        <Image
          source={flagSource}
          style={[
            styles.triggerFlag,
            variant === 'onAccent' && styles.triggerFlagOnAccent,
          ]}
          resizeMode="cover"
          accessibilityIgnoresInvertColors
        />
      </Pressable>
      <LanguageModal visible={visible} onClose={() => setVisible(false)} />
    </>
  );
}

type LanguageModalProps = {
  visible: boolean;
  onClose: () => void;
};

function LanguageModal({ visible, onClose }: LanguageModalProps) {
  const { t } = useTranslation('default');
  const dispatch = useAppDispatch();
  const current = useAppSelector(s => s.config.language);

  const pick = useCallback(
    (language: ILanguages) => {
      dispatch(setLanguage({ language }));
      onClose();
    },
    [dispatch, onClose],
  );

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={e => e.stopPropagation()}>
          <Text style={styles.sheetTitle}>{t('languageModalTitle')}</Text>
          {OPTIONS.map(({ code, labelKey, flag }) => {
            const selected = current === code;
            return (
              <Pressable
                key={code}
                onPress={() => pick(code)}
                style={({ pressed }) => [
                  styles.option,
                  selected && styles.optionSelected,
                  pressed && styles.optionPressed,
                ]}
              >
                <View style={styles.optionLeft}>
                  <Image
                    source={flag}
                    style={styles.optionFlag}
                    resizeMode="cover"
                    accessibilityIgnoresInvertColors
                  />
                  <Text
                    style={[
                      styles.optionText,
                      selected && styles.optionTextSelected,
                    ]}
                  >
                    {t(labelKey)}
                  </Text>
                </View>
                {selected ? (
                  <Text style={styles.checkmark}>✓</Text>
                ) : (
                  <View style={styles.checkPlaceholder} />
                )}
              </Pressable>
            );
          })}
          <Pressable
            onPress={onClose}
            style={({ pressed }) => [
              styles.closeBtn,
              pressed && styles.closeBtnPressed,
            ]}
          >
            <Text style={styles.closeBtnText}>{t('languageClose')}</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  trigger: {
    padding: 6,
    borderRadius: theme.radius.md,
    borderWidth: 1,
  },
  triggerDefault: {
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  triggerOnAccent: {
    borderColor: 'rgba(255,255,255,0.45)',
    backgroundColor: 'rgba(255,255,255,0.12)',
  },
  triggerPressed: {
    opacity: 0.85,
  },
  triggerFlag: {
    width: 34,
    height: 24,
    borderRadius: 4,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    overflow: 'hidden',
  },
  triggerFlagOnAccent: {
    borderColor: 'rgba(255,255,255,0.55)',
  },
  overlay: {
    flex: 1,
    backgroundColor: theme.colors.overlay,
    justifyContent: 'center',
    paddingHorizontal: theme.space.lg,
  },
  sheet: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    padding: theme.space.lg,
    ...theme.shadow.card,
  },
  sheetTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.text,
    marginBottom: theme.space.md,
    textAlign: 'center',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: theme.space.sm,
    paddingHorizontal: theme.space.md,
    borderRadius: theme.radius.md,
    marginBottom: theme.space.xs,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    backgroundColor: theme.colors.surfaceMuted,
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.space.sm,
    flex: 1,
  },
  optionFlag: {
    width: 36,
    height: 24,
    borderRadius: 4,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: theme.colors.border,
    overflow: 'hidden',
  },
  optionSelected: {
    borderColor: theme.colors.accentMuted,
    backgroundColor: theme.colors.accentSoft,
  },
  optionPressed: {
    opacity: 0.92,
  },
  optionText: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text,
  },
  optionTextSelected: {
    color: theme.colors.accent,
  },
  checkmark: {
    fontSize: 18,
    fontWeight: '800',
    color: theme.colors.accent,
  },
  checkPlaceholder: {
    width: 18,
  },
  closeBtn: {
    marginTop: theme.space.md,
    paddingVertical: theme.space.sm,
    alignItems: 'center',
  },
  closeBtnPressed: {
    opacity: 0.7,
  },
  closeBtnText: {
    fontSize: 15,
    fontWeight: '700',
    color: theme.colors.textSecondary,
  },
});
