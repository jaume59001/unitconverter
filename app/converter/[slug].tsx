import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  type ViewStyle,
} from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts } from '@/constants/theme';
import {
  Converter,
  convertersBySlug,
  type AffineUnit,
  type LinearUnit,
} from '@/constants/converters';

const accent = '#1F6E65';

export default function ConverterScreen() {
  const params = useLocalSearchParams();
  const slug = typeof params.slug === 'string' ? params.slug : '';
  const converter = convertersBySlug[slug];

  if (!converter) {
    return (
      <ThemedView style={styles.missing}>
        <ThemedText type="title">Converter not found</ThemedText>
        <ThemedText>We couldn&apos;t find that converter.</ThemedText>
      </ThemedView>
    );
  }

  return <ConverterBody converter={converter} />;
}

function ConverterBody({ converter }: { converter: Converter }) {
  const [value, setValue] = useState('1');
  const [fromUnitKey, setFromUnitKey] = useState(converter.units[0].key);
  const [toUnitKey, setToUnitKey] = useState(
    converter.units[1]?.key ?? converter.units[0].key
  );
  const [textValue, setTextValue] = useState('Sample text');

  const units = converter.units;
  const fromUnit = units.find((unit) => unit.key === fromUnitKey) ?? units[0];
  const toUnit = units.find((unit) => unit.key === toUnitKey) ?? units[0];

  const numericValue = Number.parseFloat(value);

  const converted = useMemo(() => {
    if (converter.kind === 'case') {
      return convertCase(textValue, toUnit.key);
    }

    if (converter.kind === 'numberBase') {
      return convertNumberBase(value, fromUnit.key, toUnit.key);
    }

    if (!Number.isFinite(numericValue)) return null;

    if (converter.kind === 'temperature') {
      const from = fromUnit as AffineUnit;
      const to = toUnit as AffineUnit;
      return to.fromBase(from.toBase(numericValue));
    }

    if (converter.kind === 'fuelConsumption') {
      return convertFuelConsumption(numericValue, fromUnit.key, toUnit.key);
    }

    if (converter.kind === 'frequencyWavelength') {
      return convertFrequencyWavelength(numericValue, fromUnit.key, toUnit.key);
    }

    if (converter.kind === 'sound') {
      return convertSound(numericValue, fromUnit.key, toUnit.key);
    }

    const linearFrom = fromUnit as LinearUnit;
    const linearTo = toUnit as LinearUnit;
    return (numericValue * linearFrom.factor) / linearTo.factor;
  }, [
    converter.kind,
    fromUnit,
    toUnit,
    numericValue,
    textValue,
    value,
  ]);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#F7F1EA', dark: '#171411' }}
      headerImage={<View style={styles.headerGraphic} />}>
      <Stack.Screen options={{ title: converter.title }} />
      <ThemedView style={styles.hero}>
        <ThemedText type="title" style={styles.heroTitle}>
          {converter.title}
        </ThemedText>
        {converter.description ? (
          <ThemedText style={styles.heroCopy}>{converter.description}</ThemedText>
        ) : null}
      </ThemedView>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Converter
        </ThemedText>
        {converter.kind === 'case' ? (
          <View style={styles.inputBlock}>
            <ThemedText style={styles.label}>Input Text</ThemedText>
            <TextInput
              value={textValue}
              onChangeText={setTextValue}
              placeholder="Type text"
              placeholderTextColor="#9C8E81"
              multiline
              style={[styles.input, styles.textArea]}
            />
          </View>
        ) : (
          <View style={styles.inputBlock}>
            <ThemedText style={styles.label}>Value</ThemedText>
            <TextInput
              value={value}
              onChangeText={setValue}
              keyboardType="decimal-pad"
              placeholder="0"
              placeholderTextColor="#9C8E81"
              style={styles.input}
            />
          </View>
        )}

        <View style={styles.inputRow}>
          <View style={styles.inputBlock}>
            <ThemedText style={styles.label}>From</ThemedText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.unitRow}>
              {units.map((unit) => (
                <Pressable
                  key={unit.key}
                  onPress={() => setFromUnitKey(unit.key)}
                  style={({ pressed }) => [
                    styles.unitChip,
                    unitChipStyle(fromUnitKey === unit.key, pressed),
                  ]}>
                  <ThemedText style={unitChipTextStyle(fromUnitKey === unit.key)}>
                    {unit.abbr || unit.label}
                  </ThemedText>
                </Pressable>
              ))}
            </ScrollView>
          </View>
          <View style={styles.inputBlock}>
            <ThemedText style={styles.label}>To</ThemedText>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.unitRow}>
              {units.map((unit) => (
                <Pressable
                  key={unit.key}
                  onPress={() => setToUnitKey(unit.key)}
                  style={({ pressed }) => [
                    styles.unitChip,
                    unitChipStyle(toUnitKey === unit.key, pressed),
                  ]}>
                  <ThemedText style={unitChipTextStyle(toUnitKey === unit.key)}>
                    {unit.abbr || unit.label}
                  </ThemedText>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>

        <View style={styles.outputBox}>
          <ThemedText style={styles.outputLabel}>Result</ThemedText>
          <ThemedText style={styles.outputValue}>
            {converted === null ? '--' : formatResult(converted)}
          </ThemedText>
        </View>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const formatResult = (value: number | string) => {
  if (typeof value === 'string') return value;
  const rounded = Math.abs(value) >= 1000 ? value.toFixed(3) : value.toFixed(6);
  return Number.parseFloat(rounded).toString();
};

const convertNumberBase = (value: string, fromKey: string, toKey: string) => {
  const baseMap: Record<string, number> = { bin: 2, oct: 8, dec: 10, hex: 16 };
  const fromBase = baseMap[fromKey] ?? 10;
  const toBase = baseMap[toKey] ?? 10;
  const parsed = Number.parseInt(value || '0', fromBase);
  if (Number.isNaN(parsed)) return '--';
  return parsed.toString(toBase).toUpperCase();
};

const convertCase = (value: string, toKey: string) => {
  switch (toKey) {
    case 'upper':
      return value.toUpperCase();
    case 'lower':
      return value.toLowerCase();
    case 'title':
      return value
        .toLowerCase()
        .replace(/\b\w/g, (match) => match.toUpperCase());
    case 'sentence':
      return value
        .toLowerCase()
        .replace(/(^\s*\w|[.!?]\s*\w)/g, (match) => match.toUpperCase());
    case 'camel':
      return value
        .toLowerCase()
        .replace(/[^a-z0-9]+(.)/g, (_, chr) => chr.toUpperCase());
    case 'snake':
      return value
        .trim()
        .replace(/\s+/g, '_')
        .replace(/[^a-zA-Z0-9_]/g, '')
        .toLowerCase();
    case 'kebab':
      return value
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^a-zA-Z0-9-]/g, '')
        .toLowerCase();
    default:
      return value;
  }
};

const convertFuelConsumption = (value: number, fromKey: string, toKey: string) => {
  const l100ToMpgUS = (v: number) => 235.214583 / v;
  const l100ToMpgUK = (v: number) => 282.480936 / v;
  const l100ToKmPerL = (v: number) => 100 / v;
  const toL100 = (v: number, key: string) => {
    if (key === 'l100') return v;
    if (key === 'kmpl') return 100 / v;
    if (key === 'mpg_us') return 235.214583 / v;
    if (key === 'mpg_uk') return 282.480936 / v;
    return v;
  };
  const l100 = toL100(value, fromKey);
  if (toKey === 'l100') return l100;
  if (toKey === 'kmpl') return l100ToKmPerL(l100);
  if (toKey === 'mpg_us') return l100ToMpgUS(l100);
  if (toKey === 'mpg_uk') return l100ToMpgUK(l100);
  return l100;
};

const convertFrequencyWavelength = (value: number, fromKey: string, toKey: string) => {
  const c = 299_792_458; // m/s
  const frequencyKeys = new Set(['hz', 'khz', 'mhz', 'ghz', 'thz']);
  const wavelengthKeys = new Set(['m', 'cm', 'mm', 'um', 'nm']);

  const toHz = (val: number, key: string) => {
    if (!frequencyKeys.has(key)) return c / toMeters(val, key);
    const factor = frequencyFactor(key);
    return val * factor;
  };

  const toMeters = (val: number, key: string) => {
    if (!wavelengthKeys.has(key)) return c / toHz(val, key);
    const factor = wavelengthFactor(key);
    return val * factor;
  };

  const fromHz = (val: number, key: string) => {
    if (!frequencyKeys.has(key)) return fromMeters(c / val, key);
    return val / frequencyFactor(key);
  };

  const fromMeters = (val: number, key: string) => {
    if (!wavelengthKeys.has(key)) return fromHz(c / val, key);
    return val / wavelengthFactor(key);
  };

  if (frequencyKeys.has(fromKey)) {
    const hz = toHz(value, fromKey);
    return fromHz(hz, toKey);
  }
  const meters = toMeters(value, fromKey);
  return fromMeters(meters, toKey);
};

const frequencyFactor = (key: string) => {
  switch (key) {
    case 'khz':
      return 1e3;
    case 'mhz':
      return 1e6;
    case 'ghz':
      return 1e9;
    case 'thz':
      return 1e12;
    default:
      return 1;
  }
};

const wavelengthFactor = (key: string) => {
  switch (key) {
    case 'cm':
      return 0.01;
    case 'mm':
      return 0.001;
    case 'um':
      return 1e-6;
    case 'nm':
      return 1e-9;
    default:
      return 1;
  }
};

const convertSound = (value: number, fromKey: string, toKey: string) => {
  const pref = 20e-6; // reference pressure in Pa
  const toPa = (val: number, key: string) => {
    if (key === 'pa') return val;
    if (key === 'upa') return val * 1e-6;
    if (key === 'db') return pref * Math.pow(10, val / 20);
    return val;
  };
  const pa = toPa(value, fromKey);
  if (toKey === 'pa') return pa;
  if (toKey === 'upa') return pa * 1e6;
  if (toKey === 'db') return 20 * Math.log10(pa / pref);
  return pa;
};

const unitChipStyle = (active: boolean, pressed: boolean): ViewStyle => ({
  backgroundColor: active ? accent : '#F8F4F0',
  borderColor: active ? accent : '#E6DDD2',
  opacity: pressed ? 0.8 : 1,
});

const unitChipTextStyle = (active: boolean) => ({
  color: active ? '#FFFFFF' : '#2B241D',
  fontFamily: Fonts.rounded,
  fontSize: 13,
});

const styles = StyleSheet.create({
  missing: {
    flex: 1,
    padding: 32,
    gap: 12,
  },
  headerGraphic: {
    flex: 1,
    backgroundColor: '#1F6E65',
    opacity: 0.12,
  },
  hero: {
    gap: 10,
  },
  heroTitle: {
    fontFamily: Fonts.serif,
    fontSize: 28,
  },
  heroCopy: {
    color: '#4A3F34',
  },
  card: {
    borderRadius: 24,
    padding: 20,
    gap: 16,
    backgroundColor: '#FFFFFF',
    shadowColor: '#1E1A16',
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 3,
  },
  sectionTitle: {
    fontFamily: Fonts.serif,
  },
  inputRow: {
    gap: 16,
  },
  inputBlock: {
    gap: 8,
  },
  label: {
    fontFamily: Fonts.rounded,
    fontSize: 12,
    color: '#6C5C4D',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E2D6C8',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontFamily: Fonts.rounded,
    fontSize: 16,
    color: '#2B241D',
    backgroundColor: '#FCFAF8',
  },
  textArea: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  unitRow: {
    marginHorizontal: -4,
  },
  unitChip: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    borderWidth: 1,
    marginHorizontal: 4,
  },
  outputBox: {
    borderWidth: 1,
    borderColor: '#E2D6C8',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: '#F7F1EA',
    gap: 6,
  },
  outputLabel: {
    fontFamily: Fonts.rounded,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    color: '#6C5C4D',
  },
  outputValue: {
    fontFamily: Fonts.serif,
    fontSize: 22,
    color: accent,
  },
});
