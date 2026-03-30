import React from 'react';
import {
  Image,
  type ImageProps,
  type ImageSourcePropType,
  StyleSheet,
} from 'react-native';

export type AppImageProps = Omit<ImageProps, 'source'> & {
  source: ImageSourcePropType;
};

export function AppImage({
  source,
  resizeMode = 'contain',
  style,
  ...props
}: AppImageProps) {
  return (
    <Image
      source={source}
      resizeMode={resizeMode}
      style={[styles.defaultSize, style]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  defaultSize: { width: 120, height: 120 },
});
