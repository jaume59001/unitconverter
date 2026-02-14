import { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
  type ViewStyle,
} from 'react-native';
import { Link } from 'expo-router';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Fonts } from '@/constants/theme';
import { converterSections } from '@/constants/converters';

const lengthUnits = [
  { key: 'mm', label: 'Millimeters', abbr: 'mm', toBase: (v: number) => v / 1000, fromBase: (v: number) => v * 1000 },
  { key: 'cm', label: 'Centimeters', abbr: 'cm', toBase: (v: number) => v / 100, fromBase: (v: number) => v * 100 },
  { key: 'm', label: 'Meters', abbr: 'm', toBase: (v: number) => v, fromBase: (v: number) => v },
  { key: 'km', label: 'Kilometers', abbr: 'km', toBase: (v: number) => v * 1000, fromBase: (v: number) => v / 1000 },
  { key: 'in', label: 'Inches', abbr: 'in', toBase: (v: number) => v * 0.0254, fromBase: (v: number) => v / 0.0254 },
  { key: 'ft', label: 'Feet', abbr: 'ft', toBase: (v: number) => v * 0.3048, fromBase: (v: number) => v / 0.3048 },
  { key: 'yd', label: 'Yards', abbr: 'yd', toBase: (v: number) => v * 0.9144, fromBase: (v: number) => v / 0.9144 },
  { key: 'mi', label: 'Miles', abbr: 'mi', toBase: (v: number) => v * 1609.344, fromBase: (v: number) => v / 1609.344 },
];

const temperatureUnits = [
  { key: 'c', label: 'Celsius', abbr: 'C', toBase: (v: number) => v, fromBase: (v: number) => v },
  { key: 'f', label: 'Fahrenheit', abbr: 'F', toBase: (v: number) => (v - 32) * (5 / 9), fromBase: (v: number) => v * (9 / 5) + 32 },
  { key: 'k', label: 'Kelvin', abbr: 'K', toBase: (v: number) => v - 273.15, fromBase: (v: number) => v + 273.15 },
];

const areaUnits = [
  { key: 'sqm', label: 'Square Meters', abbr: 'm2', toBase: (v: number) => v, fromBase: (v: number) => v },
  { key: 'sqkm', label: 'Square Kilometers', abbr: 'km2', toBase: (v: number) => v * 1_000_000, fromBase: (v: number) => v / 1_000_000 },
  { key: 'sqft', label: 'Square Feet', abbr: 'ft2', toBase: (v: number) => v * 0.09290304, fromBase: (v: number) => v / 0.09290304 },
  { key: 'sqyd', label: 'Square Yards', abbr: 'yd2', toBase: (v: number) => v * 0.83612736, fromBase: (v: number) => v / 0.83612736 },
  { key: 'acre', label: 'Acres', abbr: 'ac', toBase: (v: number) => v * 4046.8564224, fromBase: (v: number) => v / 4046.8564224 },
];

const volumeUnits = [
  { key: 'ml', label: 'Milliliters', abbr: 'mL', toBase: (v: number) => v / 1000, fromBase: (v: number) => v * 1000 },
  { key: 'l', label: 'Liters', abbr: 'L', toBase: (v: number) => v, fromBase: (v: number) => v },
  { key: 'cup', label: 'Cups', abbr: 'cup', toBase: (v: number) => v * 0.236588, fromBase: (v: number) => v / 0.236588 },
  { key: 'gal', label: 'Gallons', abbr: 'gal', toBase: (v: number) => v * 3.78541, fromBase: (v: number) => v / 3.78541 },
];

const weightUnits = [
  { key: 'g', label: 'Grams', abbr: 'g', toBase: (v: number) => v / 1000, fromBase: (v: number) => v * 1000 },
  { key: 'kg', label: 'Kilograms', abbr: 'kg', toBase: (v: number) => v, fromBase: (v: number) => v },
  { key: 'oz', label: 'Ounces', abbr: 'oz', toBase: (v: number) => v * 0.028349523125, fromBase: (v: number) => v / 0.028349523125 },
  { key: 'lb', label: 'Pounds', abbr: 'lb', toBase: (v: number) => v * 0.45359237, fromBase: (v: number) => v / 0.45359237 },
];

const timeUnits = [
  { key: 's', label: 'Seconds', abbr: 's', toBase: (v: number) => v, fromBase: (v: number) => v },
  { key: 'min', label: 'Minutes', abbr: 'min', toBase: (v: number) => v * 60, fromBase: (v: number) => v / 60 },
  { key: 'hr', label: 'Hours', abbr: 'hr', toBase: (v: number) => v * 3600, fromBase: (v: number) => v / 3600 },
  { key: 'day', label: 'Days', abbr: 'day', toBase: (v: number) => v * 86400, fromBase: (v: number) => v / 86400 },
];

const categories = [
  { key: 'length', label: 'Length', units: lengthUnits },
  { key: 'temperature', label: 'Temperature', units: temperatureUnits },
  { key: 'area', label: 'Area', units: areaUnits },
  { key: 'volume', label: 'Volume', units: volumeUnits },
  { key: 'weight', label: 'Weight', units: weightUnits },
  { key: 'time', label: 'Time', units: timeUnits },
];

const commonConversionsLeft = [
  'cm to inches',
  'kg to lbs',
  'Celsius to Fahrenheit',
  'mm to inches',
  'meters to feet',
  'km to miles',
  'cm to feet',
  'grams to ounces',
  'inches to feet',
  'liters to gallons',
  'pounds to ounces',
  'mph to kph',
  'acres to square feet',
  'radians to degrees',
  'hp to kw',
  'meters to yards',
  'mL to cups',
];

const commonConversionsRight = [
  'inches to cm',
  'lbs to kg',
  'Fahrenheit to Celsius',
  'inches to mm',
  'feet to meters',
  'miles to km',
  'feet to cm',
  'ounces to grams',
  'feet to inches',
  'gallons to liters',
  'ounces to pounds',
  'kph to mph',
  'square feet to acres',
  'degrees to radians',
  'kw to hp',
  'yards to meters',
  'cups to mL',
];

const accent = { light: '#1F6E65', dark: '#7BD0C8' };

export default function HomeScreen() {
  const [categoryKey, setCategoryKey] = useState(categories[0].key);
  const activeCategory = useMemo(
    () => categories.find((item) => item.key === categoryKey) ?? categories[0],
    [categoryKey]
  );
  const [value, setValue] = useState('12');
  const [fromUnitKey, setFromUnitKey] = useState(activeCategory.units[0].key);
  const [toUnitKey, setToUnitKey] = useState(activeCategory.units[1].key);
  const [findFrom, setFindFrom] = useState('');
  const [findTo, setFindTo] = useState('');

  const units = activeCategory.units;
  const fromUnit = units.find((unit) => unit.key === fromUnitKey) ?? units[0];
  const toUnit = units.find((unit) => unit.key === toUnitKey) ?? units[1];

  const numericValue = Number.parseFloat(value);
  const converted = Number.isFinite(numericValue)
    ? toUnit.fromBase(fromUnit.toBase(numericValue))
    : null;

  const filteredUnits = useMemo(() => {
    const query = `${findFrom} ${findTo}`.trim().toLowerCase();
    if (!query) return [];
    const allUnits = categories.flatMap((item) => item.units.map((unit) => unit.label));
    return allUnits.filter((unit) => unit.toLowerCase().includes(query)).slice(0, 6);
  }, [findFrom, findTo]);

  const updateCategory = (key: string) => {
    const nextCategory = categories.find((item) => item.key === key) ?? categories[0];
    setCategoryKey(nextCategory.key);
    setFromUnitKey(nextCategory.units[0].key);
    setToUnitKey(nextCategory.units[1]?.key ?? nextCategory.units[0].key);
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#F7F1EA', dark: '#171411' }}
      headerImage={
        <View style={styles.headerGraphic}>
          <View style={styles.headerHalo} />
          <View style={styles.headerChip} />
        </View>
      }>
      <ThemedView style={styles.hero}>
        <ThemedText type="title" style={styles.heroTitle}>
          Unit Converter Express Version
        </ThemedText>
        <ThemedText style={styles.heroSubtitle}>calculator</ThemedText>
        <ThemedText style={styles.heroCopy}>
          Quick answers across the essentials, plus a deep library of advanced converters.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Express Converter
        </ThemedText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipRow}>
          {categories.map((item) => (
            <Pressable
              key={item.key}
              onPress={() => updateCategory(item.key)}
              style={({ pressed }) => [
                styles.chip,
                chipStyle(categoryKey === item.key, pressed),
              ]}>
              <ThemedText style={chipTextStyle(categoryKey === item.key)}>{item.label}</ThemedText>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.inputRow}>
          <View style={styles.inputBlock}>
            <ThemedText style={styles.label}>From:</ThemedText>
            <TextInput
              value={value}
              onChangeText={setValue}
              keyboardType="decimal-pad"
              placeholder="0"
              placeholderTextColor="#9C8E81"
              style={styles.input}
            />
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
                    {unit.abbr}
                  </ThemedText>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          <View style={styles.inputBlock}>
            <ThemedText style={styles.label}>To:</ThemedText>
            <View style={styles.outputBox}>
              <ThemedText style={styles.outputText}>
                {converted === null ? '--' : formatNumber(converted)}
              </ThemedText>
              <ThemedText style={styles.outputUnit}>{toUnit.abbr}</ThemedText>
            </View>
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
                    {unit.abbr}
                  </ThemedText>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>
      </ThemedView>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Find the Units to Convert
        </ThemedText>
        <View style={styles.findRow}>
          <View style={styles.findField}>
            <ThemedText style={styles.label}>From Unit:</ThemedText>
            <TextInput
              value={findFrom}
              onChangeText={setFindFrom}
              placeholder="Search a unit"
              placeholderTextColor="#9C8E81"
              style={styles.input}
            />
          </View>
          <View style={styles.findField}>
            <ThemedText style={styles.label}>To Unit:</ThemedText>
            <TextInput
              value={findTo}
              onChangeText={setFindTo}
              placeholder="Search a unit"
              placeholderTextColor="#9C8E81"
              style={styles.input}
            />
          </View>
        </View>
        {filteredUnits.length > 0 ? (
          <View style={styles.suggestionBox}>
            <ThemedText style={styles.suggestionTitle}>Matches</ThemedText>
            <View style={styles.suggestionRow}>
              {filteredUnits.map((unit) => (
                <View key={unit} style={styles.suggestionChip}>
                  <ThemedText style={styles.suggestionText}>{unit}</ThemedText>
                </View>
              ))}
            </View>
          </View>
        ) : (
          <ThemedText style={styles.helperText}>Start typing to filter unit names.</ThemedText>
        )}
      </ThemedView>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Common Conversions
        </ThemedText>
        <View style={styles.columns}>
          <View style={styles.column}>
            {commonConversionsLeft.map((item) => (
              <ThemedText key={item} style={styles.listItem}>
                {item}
              </ThemedText>
            ))}
          </View>
          <View style={styles.column}>
            {commonConversionsRight.map((item) => (
              <ThemedText key={item} style={styles.listItem}>
                {item}
              </ThemedText>
            ))}
          </View>
        </View>
      </ThemedView>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>
          Unit Converters — Full Versions
        </ThemedText>
        {converterSections.map((section) => (
          <View key={section.title} style={styles.sectionBlock}>
            <ThemedText style={styles.sectionHeading}>{section.title}</ThemedText>
            {section.converters.map((item) => (
              <Link key={item.slug} href={`/converter/${item.slug}`} asChild>
                <Pressable style={({ pressed }) => [styles.converterRow, pressed && styles.rowPressed]}>
                  <ThemedText style={styles.listItem}>{item.title}</ThemedText>
                  <ThemedText style={styles.linkHint}>Open</ThemedText>
                </Pressable>
              </Link>
            ))}
          </View>
        ))}
      </ThemedView>
    </ParallaxScrollView>
  );
}

const formatNumber = (value: number) => {
  const rounded = Math.abs(value) >= 1000 ? value.toFixed(2) : value.toFixed(4);
  return Number.parseFloat(rounded).toString();
};

const chipStyle = (active: boolean, pressed: boolean): ViewStyle => ({
  backgroundColor: active ? accent.light : '#F3EEE8',
  borderColor: active ? accent.light : '#E2D6C8',
  opacity: pressed ? 0.8 : 1,
});

const chipTextStyle = (active: boolean) => ({
  color: active ? '#FFFFFF' : '#2D241B',
  fontFamily: Fonts.rounded,
});

const unitChipStyle = (active: boolean, pressed: boolean): ViewStyle => ({
  backgroundColor: active ? '#1F6E65' : '#F8F4F0',
  borderColor: active ? '#1F6E65' : '#E6DDD2',
  opacity: pressed ? 0.8 : 1,
});

const unitChipTextStyle = (active: boolean) => ({
  color: active ? '#FFFFFF' : '#2B241D',
  fontFamily: Fonts.rounded,
  fontSize: 13,
});

const styles = StyleSheet.create({
  headerGraphic: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerHalo: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#F1DFCC',
    opacity: 0.8,
    position: 'absolute',
  },
  headerChip: {
    width: 140,
    height: 140,
    borderRadius: 32,
    backgroundColor: '#1F6E65',
    transform: [{ rotate: '-12deg' }],
  },
  hero: {
    gap: 12,
  },
  heroTitle: {
    fontFamily: Fonts.serif,
    fontSize: 30,
    lineHeight: 34,
  },
  heroSubtitle: {
    textTransform: 'uppercase',
    letterSpacing: 2,
    fontSize: 12,
    fontFamily: Fonts.rounded,
    color: '#1F6E65',
  },
  heroCopy: {
    color: '#4A3F34',
    fontSize: 15,
    lineHeight: 22,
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
  chipRow: {
    marginHorizontal: -6,
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    marginHorizontal: 6,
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
  },
  outputText: {
    fontFamily: Fonts.serif,
    fontSize: 22,
    color: '#1F6E65',
  },
  outputUnit: {
    fontFamily: Fonts.rounded,
    color: '#6C5C4D',
    marginTop: 4,
  },
  findRow: {
    gap: 12,
  },
  findField: {
    gap: 8,
  },
  suggestionBox: {
    backgroundColor: '#F7F1EA',
    borderRadius: 12,
    padding: 12,
    gap: 8,
  },
  suggestionTitle: {
    fontFamily: Fonts.rounded,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    color: '#6C5C4D',
  },
  suggestionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  suggestionChip: {
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#E2D6C8',
  },
  suggestionText: {
    fontSize: 12,
    fontFamily: Fonts.rounded,
    color: '#2B241D',
  },
  helperText: {
    color: '#6C5C4D',
  },
  columns: {
    flexDirection: 'row',
    gap: 16,
  },
  column: {
    flex: 1,
    gap: 8,
  },
  listItem: {
    fontSize: 14,
    color: '#3E342B',
  },
  sectionBlock: {
    gap: 8,
  },
  sectionHeading: {
    fontFamily: Fonts.rounded,
    textTransform: 'uppercase',
    letterSpacing: 1.4,
    fontSize: 12,
    color: '#1F6E65',
  },
  converterRow: {
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#EFE6DC',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowPressed: {
    opacity: 0.6,
  },
  linkHint: {
    fontSize: 12,
    color: '#1F6E65',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
});
