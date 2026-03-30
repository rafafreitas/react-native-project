import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type ViewStyle,
} from 'react-native';

import { theme } from '@src/constants/theme';

type Variant = 'primary' | 'outline';

export type ButtonProps = {
  title: string;
  onPress: () => void;
  loading?: boolean;
  variant?: Variant;
  disabled?: boolean;
  style?: ViewStyle;
};

export function Button({
  title,
  onPress,
  loading,
  variant = 'primary',
  disabled,
  style,
}: ButtonProps) {
  const isOutline = variant === 'outline';
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.base,
        isOutline ? styles.outline : styles.primary,
        (disabled || loading) && styles.disabled,
        pressed && !disabled && !loading && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isOutline ? theme.colors.accent : '#fff'} />
      ) : (
        <Text style={[styles.title, isOutline ? styles.titleOutline : null]}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: theme.space.md,
    borderRadius: theme.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 52,
  },
  primary: {
    backgroundColor: theme.colors.accent,
    ...theme.shadow.soft,
    shadowOpacity: 0.18,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: theme.colors.border,
  },
  disabled: { opacity: 0.55 },
  pressed: { opacity: 0.92, transform: [{ scale: 0.98 }] },
  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
  },
  titleOutline: { color: theme.colors.text },
});
