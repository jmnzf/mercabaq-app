import React, { memo, useEffect, useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Checkbox, Text } from 'react-native-paper';
import { theme } from '@theme';

type Props = React.ComponentProps<typeof Text> & {
  isChecked?: boolean;                     // controlado (externo)
  defaultChecked?: boolean;                // no controlado (estado interno inicial)
  value?: any;                             // para legacy onChangeText
  disabled?: boolean;
  onChange?: (checked: boolean) => void;   // recomendado
  onPress?: (checked: boolean) => void;    // alias
  onChangeText?: (value: any) => void;     // legacy: mantiene compatibilidad
};

const CheckboxInput = ({
  isChecked,
  defaultChecked = false,
  value,
  disabled = false,
  onChange,
  onPress,
  onChangeText,
  children,
  style,
  ...textProps
}: Props) => {
  // Soporta controlado y no controlado
  const isControlled = typeof isChecked === 'boolean';
  const [internalChecked, setInternalChecked] = useState<boolean>(
    isControlled ? !!isChecked : !!defaultChecked
  );

  // Sincroniza si es controlado
  useEffect(() => {
    if (isControlled) setInternalChecked(!!isChecked);
  }, [isChecked, isControlled]);

  const toggle = () => {
    const newChecked = !internalChecked;

    // Solo actualiza estado interno si NO es controlado
    if (!isControlled) setInternalChecked(newChecked);

    // Notifica al padre
    onChange?.(newChecked);
    onPress?.(newChecked);

    // Compatibilidad con contrato anterior
    if (onChangeText) onChangeText(newChecked ? (value ?? true) : '');
  };

  const checked = internalChecked;

  return (
    <View style={styles.container}>
      <Checkbox.Android
        disabled={disabled}
        uncheckedColor={theme.colors.custom_green_dark}
        color={theme.colors.custom_green_dark}
        status={checked ? 'checked' : 'unchecked'}
        onPress={toggle}
      />
      {children && (
        <Pressable
          style={{ flex: 1 }}
          onPress={disabled ? undefined : toggle}
          accessibilityRole="checkbox"
          accessibilityState={{ checked, disabled }}
        >
          <Text style={[{ flexShrink: 1 }, style]} {...textProps}>
            {children}
          </Text>
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center' }
});

export default memo(CheckboxInput);
