import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View, type TextInputProps } from 'react-native';

import { palette, radii, sizes, space, typography } from '@/constants/tokens';

import { AppText } from './app-text';
import { Icon } from './icon';

/**
 * A labelled text input whose border turns brand-coloured while it has focus. Given `secureTextEntry`,
 * it is a password field with an eye button that shows or hides what was typed. `prefix` and `suffix`
 * sit inside the box, for a unit such as ₹ or kg.
 */
export function TextField({
  label,
  secureTextEntry,
  prefix,
  suffix,
  hint,
  ...rest
}: TextInputProps & { label: string; prefix?: string; suffix?: string; hint?: string }) {
  const [hidden, setHidden] = useState(true);
  const [focused, setFocused] = useState(false);
  const isPassword = secureTextEntry === true;

  return (
    <View style={styles.wrap}>
      <AppText variant="label" color="textMuted">
        {label}
      </AppText>
      <View style={[styles.field, focused && styles.focused]}>
        {prefix ? (
          <AppText variant="bodyBold" color="textMuted">
            {prefix}
          </AppText>
        ) : null}
        <TextInput
          accessibilityLabel={label}
          accessibilityHint={hint}
          placeholderTextColor={palette.textFaint}
          style={styles.input}
          autoCapitalize="none"
          autoCorrect={false}
          {...rest}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          secureTextEntry={isPassword && hidden}
        />
        {suffix ? (
          <AppText variant="caption" color="textMuted">
            {suffix}
          </AppText>
        ) : null}
        {isPassword && (
          <Pressable
            onPress={() => setHidden(!hidden)}
            accessibilityRole="button"
            accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
            className="active:opacity-60"
            style={styles.toggle}>
            <Icon name={hidden ? 'eye' : 'eye-off'} size={20} color="textMuted" />
          </Pressable>
        )}
      </View>
      {hint ? (
        <AppText variant="caption" color="textFaint">
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    minHeight: 50,
    paddingHorizontal: space.md,
    borderRadius: radii.control,
    borderWidth: 1.5,
    borderColor: palette.border,
    backgroundColor: palette.surface,
  },
  focused: { borderColor: palette.brand },
  input: {
    ...typography.body,
    flex: 1,
    minWidth: 0,
    alignSelf: 'stretch',
    color: palette.text,
  },
  toggle: {
    width: sizes.touch,
    height: sizes.touch,
    marginRight: -space.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
