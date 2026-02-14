export type BaseUnit = {
  key: string;
  label: string;
  abbr: string;
};

export type LinearUnit = BaseUnit & {
  factor: number;
};

export type AffineUnit = BaseUnit & {
  toBase: (value: number) => number;
  fromBase: (value: number) => number;
};

export type ConverterKind =
  | 'linear'
  | 'temperature'
  | 'fuelConsumption'
  | 'frequencyWavelength'
  | 'numberBase'
  | 'case'
  | 'sound';

export type Converter = {
  slug: string;
  title: string;
  section: string;
  kind: ConverterKind;
  units: BaseUnit[] | LinearUnit[] | AffineUnit[];
  description?: string;
};

const linear = (units: LinearUnit[], meta: Omit<Converter, 'units' | 'kind'>): Converter => ({
  ...meta,
  kind: 'linear',
  units,
});

const temperature = (units: AffineUnit[], meta: Omit<Converter, 'units' | 'kind'>): Converter => ({
  ...meta,
  kind: 'temperature',
  units,
});

const numberBase = (meta: Omit<Converter, 'units' | 'kind'>): Converter => ({
  ...meta,
  kind: 'numberBase',
  units: [
    { key: 'bin', label: 'Binary', abbr: 'BIN', factor: 2 },
    { key: 'oct', label: 'Octal', abbr: 'OCT', factor: 8 },
    { key: 'dec', label: 'Decimal', abbr: 'DEC', factor: 10 },
    { key: 'hex', label: 'Hexadecimal', abbr: 'HEX', factor: 16 },
  ],
});

const caseConverter = (meta: Omit<Converter, 'units' | 'kind'>): Converter => ({
  ...meta,
  kind: 'case',
  units: [
    { key: 'upper', label: 'UPPERCASE', abbr: 'UP' },
    { key: 'lower', label: 'lowercase', abbr: 'low' },
    { key: 'title', label: 'Title Case', abbr: 'Title' },
    { key: 'sentence', label: 'Sentence case', abbr: 'Sentence' },
    { key: 'camel', label: 'camelCase', abbr: 'camel' },
    { key: 'snake', label: 'snake_case', abbr: 'snake' },
    { key: 'kebab', label: 'kebab-case', abbr: 'kebab' },
  ],
});

const fuelConsumption = (meta: Omit<Converter, 'units' | 'kind'>): Converter => ({
  ...meta,
  kind: 'fuelConsumption',
  units: [
    { key: 'l100', label: 'Liters per 100 km', abbr: 'L/100km', factor: 1 },
    { key: 'kmpl', label: 'Kilometers per liter', abbr: 'km/L', factor: 1 },
    { key: 'mpg_us', label: 'Miles per gallon (US)', abbr: 'mpg (US)', factor: 1 },
    { key: 'mpg_uk', label: 'Miles per gallon (UK)', abbr: 'mpg (UK)', factor: 1 },
  ],
});

const frequencyWavelength = (meta: Omit<Converter, 'units' | 'kind'>): Converter => ({
  ...meta,
  kind: 'frequencyWavelength',
  units: [
    { key: 'hz', label: 'Hertz', abbr: 'Hz', factor: 1 },
    { key: 'khz', label: 'Kilohertz', abbr: 'kHz', factor: 1e3 },
    { key: 'mhz', label: 'Megahertz', abbr: 'MHz', factor: 1e6 },
    { key: 'ghz', label: 'Gigahertz', abbr: 'GHz', factor: 1e9 },
    { key: 'thz', label: 'Terahertz', abbr: 'THz', factor: 1e12 },
    { key: 'm', label: 'Meters', abbr: 'm', factor: 1 },
    { key: 'cm', label: 'Centimeters', abbr: 'cm', factor: 0.01 },
    { key: 'mm', label: 'Millimeters', abbr: 'mm', factor: 0.001 },
    { key: 'um', label: 'Micrometers', abbr: 'um', factor: 1e-6 },
    { key: 'nm', label: 'Nanometers', abbr: 'nm', factor: 1e-9 },
  ],
});

const sound = (meta: Omit<Converter, 'units' | 'kind'>): Converter => ({
  ...meta,
  kind: 'sound',
  units: [
    { key: 'db', label: 'Decibel (SPL)', abbr: 'dB SPL', factor: 1 },
    { key: 'pa', label: 'Pascal', abbr: 'Pa', factor: 1 },
    { key: 'upa', label: 'MicroPascal', abbr: 'uPa', factor: 1 },
  ],
});

export const converterSections = [
  {
    title: 'Common Converters',
    converters: [
      linear(
        [
          { key: 'mm', label: 'Millimeters', abbr: 'mm', factor: 0.001 },
          { key: 'cm', label: 'Centimeters', abbr: 'cm', factor: 0.01 },
          { key: 'm', label: 'Meters', abbr: 'm', factor: 1 },
          { key: 'km', label: 'Kilometers', abbr: 'km', factor: 1000 },
          { key: 'in', label: 'Inches', abbr: 'in', factor: 0.0254 },
          { key: 'ft', label: 'Feet', abbr: 'ft', factor: 0.3048 },
          { key: 'yd', label: 'Yards', abbr: 'yd', factor: 0.9144 },
          { key: 'mi', label: 'Miles', abbr: 'mi', factor: 1609.344 },
        ],
        {
          slug: 'length',
          title: 'Length Converter',
          section: 'Common Converters',
          description: 'Distance and length units.'
        }
      ),
      linear(
        [
          { key: 'g', label: 'Grams', abbr: 'g', factor: 0.001 },
          { key: 'kg', label: 'Kilograms', abbr: 'kg', factor: 1 },
          { key: 'oz', label: 'Ounces', abbr: 'oz', factor: 0.028349523125 },
          { key: 'lb', label: 'Pounds', abbr: 'lb', factor: 0.45359237 },
          { key: 'ton', label: 'Metric Tons', abbr: 't', factor: 1000 },
        ],
        {
          slug: 'weight-mass',
          title: 'Weight and Mass Converter',
          section: 'Common Converters',
          description: 'Mass conversions across metric and imperial units.'
        }
      ),
      linear(
        [
          { key: 'ml', label: 'Milliliters', abbr: 'mL', factor: 0.001 },
          { key: 'l', label: 'Liters', abbr: 'L', factor: 1 },
          { key: 'm3', label: 'Cubic Meters', abbr: 'm3', factor: 1000 },
          { key: 'cup', label: 'Cups', abbr: 'cup', factor: 0.236588 },
          { key: 'pt', label: 'Pints', abbr: 'pt', factor: 0.473176 },
          { key: 'qt', label: 'Quarts', abbr: 'qt', factor: 0.946353 },
          { key: 'gal', label: 'Gallons', abbr: 'gal', factor: 3.78541 },
        ],
        {
          slug: 'volume',
          title: 'Volume Converter',
          section: 'Common Converters',
          description: 'Everyday liquid volume conversions.'
        }
      ),
      temperature(
        [
          { key: 'c', label: 'Celsius', abbr: 'C', toBase: (v) => v, fromBase: (v) => v },
          { key: 'f', label: 'Fahrenheit', abbr: 'F', toBase: (v) => (v - 32) * (5 / 9), fromBase: (v) => v * (9 / 5) + 32 },
          { key: 'k', label: 'Kelvin', abbr: 'K', toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
          { key: 'r', label: 'Rankine', abbr: 'R', toBase: (v) => (v - 491.67) * (5 / 9), fromBase: (v) => (v + 273.15) * (9 / 5) },
        ],
        {
          slug: 'temperature',
          title: 'Temperature Converter',
          section: 'Common Converters',
          description: 'Convert between temperature scales.'
        }
      ),
      linear(
        [
          { key: 'sqm', label: 'Square Meters', abbr: 'm2', factor: 1 },
          { key: 'sqkm', label: 'Square Kilometers', abbr: 'km2', factor: 1_000_000 },
          { key: 'sqft', label: 'Square Feet', abbr: 'ft2', factor: 0.09290304 },
          { key: 'sqyd', label: 'Square Yards', abbr: 'yd2', factor: 0.83612736 },
          { key: 'acre', label: 'Acres', abbr: 'ac', factor: 4046.8564224 },
          { key: 'hectare', label: 'Hectares', abbr: 'ha', factor: 10000 },
        ],
        {
          slug: 'area',
          title: 'Area Converter',
          section: 'Common Converters',
          description: 'Surface and land area conversions.'
        }
      ),
      linear(
        [
          { key: 'pa', label: 'Pascal', abbr: 'Pa', factor: 1 },
          { key: 'kpa', label: 'Kilopascal', abbr: 'kPa', factor: 1000 },
          { key: 'bar', label: 'Bar', abbr: 'bar', factor: 100000 },
          { key: 'psi', label: 'PSI', abbr: 'psi', factor: 6894.7572932 },
          { key: 'atm', label: 'Atmosphere', abbr: 'atm', factor: 101325 },
        ],
        {
          slug: 'pressure',
          title: 'Pressure Converter',
          section: 'Common Converters',
          description: 'Pressure and stress units.'
        }
      ),
      linear(
        [
          { key: 'j', label: 'Joule', abbr: 'J', factor: 1 },
          { key: 'kj', label: 'Kilojoule', abbr: 'kJ', factor: 1000 },
          { key: 'wh', label: 'Watt-hour', abbr: 'Wh', factor: 3600 },
          { key: 'kwh', label: 'Kilowatt-hour', abbr: 'kWh', factor: 3_600_000 },
          { key: 'btu', label: 'BTU', abbr: 'BTU', factor: 1055.05585262 },
          { key: 'cal', label: 'Calorie', abbr: 'cal', factor: 4.184 },
          { key: 'kcal', label: 'Kilocalorie', abbr: 'kcal', factor: 4184 },
        ],
        {
          slug: 'energy',
          title: 'Energy Converter',
          section: 'Common Converters',
          description: 'Energy and heat units.'
        }
      ),
      linear(
        [
          { key: 'l', label: 'Liters', abbr: 'L', factor: 1 },
          { key: 'm3', label: 'Cubic Meters', abbr: 'm3', factor: 1000 },
          { key: 'bu', label: 'Bushel (US)', abbr: 'bu', factor: 35.23907 },
          { key: 'ft3', label: 'Cubic Feet', abbr: 'ft3', factor: 28.3168466 },
          { key: 'gal', label: 'Gallons', abbr: 'gal', factor: 3.78541 },
        ],
        {
          slug: 'volume-dry',
          title: 'Volume - Dry Converter',
          section: 'Common Converters',
          description: 'Dry volume units for bulk goods.'
        }
      ),
      linear(
        [
          { key: 'usd', label: 'US Dollar', abbr: 'USD', factor: 1 },
          { key: 'eur', label: 'Euro', abbr: 'EUR', factor: 1.08 },
          { key: 'gbp', label: 'British Pound', abbr: 'GBP', factor: 1.28 },
          { key: 'jpy', label: 'Japanese Yen', abbr: 'JPY', factor: 0.0066 },
          { key: 'cad', label: 'Canadian Dollar', abbr: 'CAD', factor: 0.74 },
          { key: 'aud', label: 'Australian Dollar', abbr: 'AUD', factor: 0.66 },
          { key: 'inr', label: 'Indian Rupee', abbr: 'INR', factor: 0.012 },
        ],
        {
          slug: 'currency',
          title: 'Currency Converter',
          section: 'Common Converters',
          description: 'Static sample rates for common currencies.'
        }
      ),
      caseConverter({
        slug: 'case',
        title: 'Case Converter',
        section: 'Common Converters',
        description: 'Transform text between common case styles.'
      }),
      linear(
        [
          { key: 'w', label: 'Watt', abbr: 'W', factor: 1 },
          { key: 'kw', label: 'Kilowatt', abbr: 'kW', factor: 1000 },
          { key: 'mw', label: 'Megawatt', abbr: 'MW', factor: 1_000_000 },
          { key: 'hp', label: 'Horsepower', abbr: 'hp', factor: 745.699872 },
        ],
        {
          slug: 'power',
          title: 'Power Converter',
          section: 'Common Converters',
          description: 'Mechanical and electrical power units.'
        }
      ),
      linear(
        [
          { key: 'n', label: 'Newton', abbr: 'N', factor: 1 },
          { key: 'kn', label: 'Kilonewton', abbr: 'kN', factor: 1000 },
          { key: 'lbf', label: 'Pound-force', abbr: 'lbf', factor: 4.4482216152605 },
          { key: 'kgf', label: 'Kilogram-force', abbr: 'kgf', factor: 9.80665 },
        ],
        {
          slug: 'force',
          title: 'Force Converter',
          section: 'Common Converters',
          description: 'Force and load units.'
        }
      ),
      linear(
        [
          { key: 's', label: 'Seconds', abbr: 's', factor: 1 },
          { key: 'min', label: 'Minutes', abbr: 'min', factor: 60 },
          { key: 'hr', label: 'Hours', abbr: 'hr', factor: 3600 },
          { key: 'day', label: 'Days', abbr: 'day', factor: 86400 },
          { key: 'week', label: 'Weeks', abbr: 'wk', factor: 604800 },
          { key: 'yr', label: 'Years', abbr: 'yr', factor: 31_536_000 },
        ],
        {
          slug: 'time',
          title: 'Time Converter',
          section: 'Common Converters',
          description: 'Time and duration units.'
        }
      ),
      linear(
        [
          { key: 'mps', label: 'Meters per second', abbr: 'm/s', factor: 1 },
          { key: 'kph', label: 'Kilometers per hour', abbr: 'km/h', factor: 0.2777777778 },
          { key: 'mph', label: 'Miles per hour', abbr: 'mph', factor: 0.44704 },
          { key: 'ftps', label: 'Feet per second', abbr: 'ft/s', factor: 0.3048 },
          { key: 'knot', label: 'Knot', abbr: 'kt', factor: 0.514444 },
        ],
        {
          slug: 'speed',
          title: 'Speed Converter',
          section: 'Common Converters',
          description: 'Velocity and travel speed.'
        }
      ),
      linear(
        [
          { key: 'deg', label: 'Degrees', abbr: 'deg', factor: 1 },
          { key: 'rad', label: 'Radians', abbr: 'rad', factor: 57.29577951308232 },
          { key: 'grad', label: 'Gradians', abbr: 'grad', factor: 0.9 },
        ],
        {
          slug: 'angle',
          title: 'Angle Converter',
          section: 'Common Converters',
          description: 'Angular measurement units.'
        }
      ),
      fuelConsumption({
        slug: 'fuel-consumption',
        title: 'Fuel Consumption Converter',
        section: 'Common Converters',
        description: 'Fuel usage and efficiency.'
      }),
      numberBase({
        slug: 'numbers',
        title: 'Numbers Converter',
        section: 'Common Converters',
        description: 'Convert between number bases.'
      }),
      linear(
        [
          { key: 'bit', label: 'Bit', abbr: 'b', factor: 1 },
          { key: 'byte', label: 'Byte', abbr: 'B', factor: 8 },
          { key: 'kb', label: 'Kilobit', abbr: 'Kb', factor: 1_000 },
          { key: 'mb', label: 'Megabit', abbr: 'Mb', factor: 1_000_000 },
          { key: 'gb', label: 'Gigabit', abbr: 'Gb', factor: 1_000_000_000 },
          { key: 'kib', label: 'Kibibit', abbr: 'Kib', factor: 1024 },
          { key: 'mib', label: 'Mebibit', abbr: 'Mib', factor: 1024 * 1024 },
          { key: 'gib', label: 'Gibibit', abbr: 'Gib', factor: 1024 * 1024 * 1024 },
        ],
        {
          slug: 'data-storage',
          title: 'Data Storage Converter',
          section: 'Common Converters',
          description: 'Binary and decimal storage units.'
        }
      ),
    ],
  },
  {
    title: 'Engineering Converters',
    converters: [
      linear(
        [
          { key: 'radps', label: 'Radians per second', abbr: 'rad/s', factor: 1 },
          { key: 'degps', label: 'Degrees per second', abbr: 'deg/s', factor: 0.01745329252 },
          { key: 'rpm', label: 'Revolutions per minute', abbr: 'rpm', factor: 0.10471975512 },
        ],
        {
          slug: 'velocity-angular',
          title: 'Velocity - Angular Converter',
          section: 'Engineering Converters',
        }
      ),
      linear(
        [
          { key: 'mps2', label: 'Meters per second squared', abbr: 'm/s2', factor: 1 },
          { key: 'gal', label: 'Gal', abbr: 'Gal', factor: 0.01 },
          { key: 'ftps2', label: 'Feet per second squared', abbr: 'ft/s2', factor: 0.3048 },
          { key: 'g', label: 'Standard gravity', abbr: 'g', factor: 9.80665 },
        ],
        {
          slug: 'acceleration',
          title: 'Acceleration Converter',
          section: 'Engineering Converters',
        }
      ),
      linear(
        [
          { key: 'radps2', label: 'Radians per second squared', abbr: 'rad/s2', factor: 1 },
          { key: 'degps2', label: 'Degrees per second squared', abbr: 'deg/s2', factor: 0.01745329252 },
          { key: 'rpmps', label: 'RPM per second', abbr: 'rpm/s', factor: 0.10471975512 },
        ],
        {
          slug: 'acceleration-angular',
          title: 'Acceleration - Angular Converter',
          section: 'Engineering Converters',
        }
      ),
      linear(
        [
          { key: 'kgm3', label: 'Kilogram per cubic meter', abbr: 'kg/m3', factor: 1 },
          { key: 'gcm3', label: 'Gram per cubic centimeter', abbr: 'g/cm3', factor: 1000 },
          { key: 'lbft3', label: 'Pound per cubic foot', abbr: 'lb/ft3', factor: 16.018463 },
          { key: 'lbgal', label: 'Pound per gallon (US)', abbr: 'lb/gal', factor: 119.826427 },
        ],
        {
          slug: 'density',
          title: 'Density Converter',
          section: 'Engineering Converters',
        }
      ),
      linear(
        [
          { key: 'm3kg', label: 'Cubic meter per kilogram', abbr: 'm3/kg', factor: 1 },
          { key: 'cm3g', label: 'Cubic centimeter per gram', abbr: 'cm3/g', factor: 0.001 },
          { key: 'ft3lb', label: 'Cubic foot per pound', abbr: 'ft3/lb', factor: 0.06242796 },
        ],
        {
          slug: 'specific-volume',
          title: 'Specific Volume Converter',
          section: 'Engineering Converters',
        }
      ),
      linear(
        [
          { key: 'kgm2', label: 'Kilogram square meter', abbr: 'kg m2', factor: 1 },
          { key: 'gm2', label: 'Gram square meter', abbr: 'g m2', factor: 0.001 },
          { key: 'lbft2', label: 'Pound square foot', abbr: 'lb ft2', factor: 0.04214011 },
        ],
        {
          slug: 'moment-of-inertia',
          title: 'Moment of Inertia Converter',
          section: 'Engineering Converters',
        }
      ),
      linear(
        [
          { key: 'nm', label: 'Newton meter', abbr: 'N m', factor: 1 },
          { key: 'knm', label: 'Kilonewton meter', abbr: 'kN m', factor: 1000 },
          { key: 'lbf_ft', label: 'Pound-force foot', abbr: 'lbf ft', factor: 1.3558179483 },
        ],
        {
          slug: 'moment-of-force',
          title: 'Moment of Force Converter',
          section: 'Engineering Converters',
        }
      ),
      linear(
        [
          { key: 'nm', label: 'Newton meter', abbr: 'N m', factor: 1 },
          { key: 'lbf_ft', label: 'Pound-force foot', abbr: 'lbf ft', factor: 1.3558179483 },
          { key: 'lbf_in', label: 'Pound-force inch', abbr: 'lbf in', factor: 0.112984829 },
        ],
        {
          slug: 'torque',
          title: 'Torque Converter',
          section: 'Engineering Converters',
        }
      ),
    ],
  },
  {
    title: 'Heat Converters',
    converters: [
      linear(
        [
          { key: 'mjkg', label: 'Megajoule per kilogram', abbr: 'MJ/kg', factor: 1 },
          { key: 'kjkg', label: 'Kilojoule per kilogram', abbr: 'kJ/kg', factor: 0.001 },
          { key: 'btu_lb', label: 'BTU per pound', abbr: 'BTU/lb', factor: 0.002326 },
          { key: 'kwhkg', label: 'Kilowatt-hour per kilogram', abbr: 'kWh/kg', factor: 3.6 },
        ],
        {
          slug: 'fuel-efficiency-mass',
          title: 'Fuel Efficiency - Mass Converter',
          section: 'Heat Converters',
          description: 'Energy per unit mass.'
        }
      ),
      linear(
        [
          { key: 'mjL', label: 'Megajoule per liter', abbr: 'MJ/L', factor: 1 },
          { key: 'kwhm3', label: 'Kilowatt-hour per cubic meter', abbr: 'kWh/m3', factor: 0.0036 },
          { key: 'btu_gal', label: 'BTU per gallon', abbr: 'BTU/gal', factor: 0.0002642 },
        ],
        {
          slug: 'fuel-efficiency-volume',
          title: 'Fuel Efficiency - Volume Converter',
          section: 'Heat Converters',
          description: 'Energy per unit volume.'
        }
      ),
      linear(
        [
          { key: 'c', label: 'Celsius interval', abbr: 'dC', factor: 1 },
          { key: 'k', label: 'Kelvin interval', abbr: 'dK', factor: 1 },
          { key: 'f', label: 'Fahrenheit interval', abbr: 'dF', factor: 5 / 9 },
          { key: 'r', label: 'Rankine interval', abbr: 'dR', factor: 5 / 9 },
        ],
        {
          slug: 'temperature-interval',
          title: 'Temperature Interval Converter',
          section: 'Heat Converters',
        }
      ),
      linear(
        [
          { key: 'perK', label: 'Per Kelvin', abbr: '1/K', factor: 1 },
          { key: 'perC', label: 'Per Celsius', abbr: '1/C', factor: 1 },
          { key: 'perF', label: 'Per Fahrenheit', abbr: '1/F', factor: 1.8 },
        ],
        {
          slug: 'thermal-expansion',
          title: 'Thermal Expansion Converter',
          section: 'Heat Converters',
        }
      ),
      linear(
        [
          { key: 'kW', label: 'Kelvin per Watt', abbr: 'K/W', factor: 1 },
          { key: 'cW', label: 'Celsius per Watt', abbr: 'C/W', factor: 1 },
          { key: 'fBtu', label: 'Fahrenheit hour per BTU', abbr: 'F hr/BTU', factor: 1.895634 },
        ],
        {
          slug: 'thermal-resistance',
          title: 'Thermal Resistance Converter',
          section: 'Heat Converters',
        }
      ),
      linear(
        [
          { key: 'w_mk', label: 'Watt per meter K', abbr: 'W/mK', factor: 1 },
          { key: 'w_cmK', label: 'Watt per cm K', abbr: 'W/cmK', factor: 100 },
          { key: 'btu', label: 'BTU per hr ft F', abbr: 'BTU/(hr ft F)', factor: 1.730735 },
        ],
        {
          slug: 'thermal-conductivity',
          title: 'Thermal Conductivity Converter',
          section: 'Heat Converters',
        }
      ),
      linear(
        [
          { key: 'jkgk', label: 'Joule per kg K', abbr: 'J/kgK', factor: 1 },
          { key: 'kjkgk', label: 'Kilojoule per kg K', abbr: 'kJ/kgK', factor: 1000 },
          { key: 'calgk', label: 'Calorie per g C', abbr: 'cal/gC', factor: 4184 },
          { key: 'btulbf', label: 'BTU per lb F', abbr: 'BTU/lbF', factor: 4186.8 },
        ],
        {
          slug: 'specific-heat-capacity',
          title: 'Specific Heat Capacity Converter',
          section: 'Heat Converters',
        }
      ),
      linear(
        [
          { key: 'jm3', label: 'Joule per cubic meter', abbr: 'J/m3', factor: 1 },
          { key: 'kjm3', label: 'Kilojoule per cubic meter', abbr: 'kJ/m3', factor: 1000 },
          { key: 'btufth3', label: 'BTU per cubic foot', abbr: 'BTU/ft3', factor: 37_253.5 },
        ],
        {
          slug: 'heat-density',
          title: 'Heat Density Converter',
          section: 'Heat Converters',
        }
      ),
      linear(
        [
          { key: 'wm2', label: 'Watt per square meter', abbr: 'W/m2', factor: 1 },
          { key: 'wcm2', label: 'Watt per square cm', abbr: 'W/cm2', factor: 10_000 },
          { key: 'btufth2', label: 'BTU per hr ft2', abbr: 'BTU/hr ft2', factor: 3.15459 },
        ],
        {
          slug: 'heat-flux-density',
          title: 'Heat Flux Density Converter',
          section: 'Heat Converters',
        }
      ),
      linear(
        [
          { key: 'wm2k', label: 'Watt per square meter K', abbr: 'W/m2K', factor: 1 },
          { key: 'wcm2k', label: 'Watt per square cm K', abbr: 'W/cm2K', factor: 10_000 },
          { key: 'btufth2f', label: 'BTU per hr ft2 F', abbr: 'BTU/hr ft2 F', factor: 5.678263 },
        ],
        {
          slug: 'heat-transfer-coefficient',
          title: 'Heat Transfer Coefficient Converter',
          section: 'Heat Converters',
        }
      ),
    ],
  },
  {
    title: 'Fluids Converters',
    converters: [
      linear(
        [
          { key: 'm3s', label: 'Cubic meter per second', abbr: 'm3/s', factor: 1 },
          { key: 'ls', label: 'Liter per second', abbr: 'L/s', factor: 0.001 },
          { key: 'lmin', label: 'Liter per minute', abbr: 'L/min', factor: 0.001 / 60 },
          { key: 'm3h', label: 'Cubic meter per hour', abbr: 'm3/h', factor: 1 / 3600 },
          { key: 'ft3s', label: 'Cubic foot per second', abbr: 'ft3/s', factor: 0.0283168466 },
          { key: 'gpm', label: 'Gallon per minute', abbr: 'gpm', factor: 0.00378541 / 60 },
        ],
        {
          slug: 'flow',
          title: 'Flow Converter',
          section: 'Fluids Converters',
        }
      ),
      linear(
        [
          { key: 'kgs', label: 'Kilogram per second', abbr: 'kg/s', factor: 1 },
          { key: 'kgh', label: 'Kilogram per hour', abbr: 'kg/h', factor: 1 / 3600 },
          { key: 'lbh', label: 'Pound per hour', abbr: 'lb/h', factor: 0.45359237 / 3600 },
          { key: 'lbs', label: 'Pound per second', abbr: 'lb/s', factor: 0.45359237 },
        ],
        {
          slug: 'flow-mass',
          title: 'Flow - Mass Converter',
          section: 'Fluids Converters',
        }
      ),
      linear(
        [
          { key: 'mols', label: 'Mole per second', abbr: 'mol/s', factor: 1 },
          { key: 'molmin', label: 'Mole per minute', abbr: 'mol/min', factor: 1 / 60 },
          { key: 'kmolh', label: 'Kilomole per hour', abbr: 'kmol/h', factor: 1000 / 3600 },
        ],
        {
          slug: 'flow-molar',
          title: 'Flow - Molar Converter',
          section: 'Fluids Converters',
        }
      ),
      linear(
        [
          { key: 'kgm2s', label: 'Kilogram per m2 s', abbr: 'kg/m2s', factor: 1 },
          { key: 'lbft2s', label: 'Pound per ft2 s', abbr: 'lb/ft2s', factor: 4.88243 },
        ],
        {
          slug: 'mass-flux-density',
          title: 'Mass Flux Density Converter',
          section: 'Fluids Converters',
        }
      ),
      linear(
        [
          { key: 'molL', label: 'Mole per liter', abbr: 'mol/L', factor: 1000 },
          { key: 'mmolL', label: 'Millimole per liter', abbr: 'mmol/L', factor: 1 },
          { key: 'molm3', label: 'Mole per cubic meter', abbr: 'mol/m3', factor: 1 },
        ],
        {
          slug: 'concentration-molar',
          title: 'Concentration - Molar Converter',
          section: 'Fluids Converters',
        }
      ),
      linear(
        [
          { key: 'gL', label: 'Gram per liter', abbr: 'g/L', factor: 1 },
          { key: 'mgL', label: 'Milligram per liter', abbr: 'mg/L', factor: 0.001 },
          { key: 'ppm', label: 'Parts per million', abbr: 'ppm', factor: 0.001 },
        ],
        {
          slug: 'concentration-solution',
          title: 'Concentration - Solution Converter',
          section: 'Fluids Converters',
        }
      ),
      linear(
        [
          { key: 'pas', label: 'Pascal second', abbr: 'Pa s', factor: 1 },
          { key: 'mpas', label: 'MilliPascal second', abbr: 'mPa s', factor: 0.001 },
          { key: 'p', label: 'Poise', abbr: 'P', factor: 0.1 },
          { key: 'cp', label: 'Centipoise', abbr: 'cP', factor: 0.001 },
        ],
        {
          slug: 'viscosity-dynamic',
          title: 'Viscosity - Dynamic Converter',
          section: 'Fluids Converters',
        }
      ),
      linear(
        [
          { key: 'm2s', label: 'Square meter per second', abbr: 'm2/s', factor: 1 },
          { key: 'st', label: 'Stokes', abbr: 'St', factor: 0.0001 },
          { key: 'cst', label: 'Centistokes', abbr: 'cSt', factor: 0.000001 },
        ],
        {
          slug: 'viscosity-kinematic',
          title: 'Viscosity - Kinematic Converter',
          section: 'Fluids Converters',
        }
      ),
      linear(
        [
          { key: 'nm', label: 'Newton per meter', abbr: 'N/m', factor: 1 },
          { key: 'mnm', label: 'MilliNewton per meter', abbr: 'mN/m', factor: 0.001 },
          { key: 'dycm', label: 'Dyne per cm', abbr: 'dyn/cm', factor: 0.001 },
        ],
        {
          slug: 'surface-tension',
          title: 'Surface Tension Converter',
          section: 'Fluids Converters',
        }
      ),
      linear(
        [
          { key: 'm2', label: 'Square meter', abbr: 'm2', factor: 1 },
          { key: 'darcy', label: 'Darcy', abbr: 'D', factor: 9.869233e-13 },
          { key: 'md', label: 'Millidarcy', abbr: 'mD', factor: 9.869233e-16 },
        ],
        {
          slug: 'permeability',
          title: 'Permeability Converter',
          section: 'Fluids Converters',
        }
      ),
    ],
  },
  {
    title: 'Light Converters',
    converters: [
      linear(
        [
          { key: 'cdm2', label: 'Candela per square meter', abbr: 'cd/m2', factor: 1 },
          { key: 'nit', label: 'Nit', abbr: 'nit', factor: 1 },
          { key: 'fl', label: 'Foot-lambert', abbr: 'fL', factor: 3.426259 },
        ],
        {
          slug: 'luminance',
          title: 'Luminance Converter',
          section: 'Light Converters',
        }
      ),
      linear(
        [
          { key: 'cd', label: 'Candela', abbr: 'cd', factor: 1 },
          { key: 'mcd', label: 'Millicandela', abbr: 'mcd', factor: 0.001 },
          { key: 'kcd', label: 'Kilocandela', abbr: 'kcd', factor: 1000 },
        ],
        {
          slug: 'luminous-intensity',
          title: 'Luminous Intensity Converter',
          section: 'Light Converters',
        }
      ),
      linear(
        [
          { key: 'lux', label: 'Lux', abbr: 'lx', factor: 1 },
          { key: 'fc', label: 'Foot-candle', abbr: 'fc', factor: 10.76391 },
          { key: 'ph', label: 'Phot', abbr: 'ph', factor: 10_000 },
        ],
        {
          slug: 'illumination',
          title: 'Illumination Converter',
          section: 'Light Converters',
        }
      ),
      linear(
        [
          { key: 'ppi', label: 'Pixels per inch', abbr: 'ppi', factor: 1 },
          { key: 'ppcm', label: 'Pixels per centimeter', abbr: 'ppcm', factor: 2.54 },
          { key: 'dpi', label: 'Dots per inch', abbr: 'dpi', factor: 1 },
        ],
        {
          slug: 'digital-image-resolution',
          title: 'Digital Image Resolution Converter',
          section: 'Light Converters',
        }
      ),
      frequencyWavelength({
        slug: 'frequency-wavelength',
        title: 'Frequency Wavelength Converter',
        section: 'Light Converters',
        description: 'Convert light frequency and wavelength.'
      }),
    ],
  },
  {
    title: 'Electricity Converters',
    converters: [
      linear(
        [
          { key: 'c', label: 'Coulomb', abbr: 'C', factor: 1 },
          { key: 'mc', label: 'Millicoulomb', abbr: 'mC', factor: 0.001 },
          { key: 'uc', label: 'Microcoulomb', abbr: 'uC', factor: 0.000001 },
          { key: 'ah', label: 'Ampere hour', abbr: 'Ah', factor: 3600 },
        ],
        {
          slug: 'charge',
          title: 'Charge Converter',
          section: 'Electricity Converters',
        }
      ),
      linear(
        [
          { key: 'cm', label: 'Coulomb per meter', abbr: 'C/m', factor: 1 },
          { key: 'ccm', label: 'Coulomb per cm', abbr: 'C/cm', factor: 100 },
        ],
        {
          slug: 'linear-charge-density',
          title: 'Linear Charge Density Converter',
          section: 'Electricity Converters',
        }
      ),
      linear(
        [
          { key: 'cm2', label: 'Coulomb per square meter', abbr: 'C/m2', factor: 1 },
          { key: 'ccm2', label: 'Coulomb per square cm', abbr: 'C/cm2', factor: 10_000 },
        ],
        {
          slug: 'surface-charge-density',
          title: 'Surface Charge Density Converter',
          section: 'Electricity Converters',
        }
      ),
      linear(
        [
          { key: 'cm3', label: 'Coulomb per cubic meter', abbr: 'C/m3', factor: 1 },
          { key: 'ccm3', label: 'Coulomb per cubic cm', abbr: 'C/cm3', factor: 1_000_000 },
        ],
        {
          slug: 'volume-charge-density',
          title: 'Volume Charge Density Converter',
          section: 'Electricity Converters',
        }
      ),
      linear(
        [
          { key: 'a', label: 'Ampere', abbr: 'A', factor: 1 },
          { key: 'ma', label: 'Milliampere', abbr: 'mA', factor: 0.001 },
          { key: 'ua', label: 'Microampere', abbr: 'uA', factor: 0.000001 },
          { key: 'ka', label: 'Kiloampere', abbr: 'kA', factor: 1000 },
        ],
        {
          slug: 'current',
          title: 'Current Converter',
          section: 'Electricity Converters',
        }
      ),
      linear(
        [
          { key: 'am', label: 'Ampere per meter', abbr: 'A/m', factor: 1 },
          { key: 'acm', label: 'Ampere per cm', abbr: 'A/cm', factor: 100 },
        ],
        {
          slug: 'linear-current-density',
          title: 'Linear Current Density Converter',
          section: 'Electricity Converters',
        }
      ),
      linear(
        [
          { key: 'am2', label: 'Ampere per square meter', abbr: 'A/m2', factor: 1 },
          { key: 'acm2', label: 'Ampere per square cm', abbr: 'A/cm2', factor: 10_000 },
        ],
        {
          slug: 'surface-current-density',
          title: 'Surface Current Density Converter',
          section: 'Electricity Converters',
        }
      ),
      linear(
        [
          { key: 'vm', label: 'Volt per meter', abbr: 'V/m', factor: 1 },
          { key: 'kvm', label: 'Kilovolt per meter', abbr: 'kV/m', factor: 1000 },
        ],
        {
          slug: 'electric-field-strength',
          title: 'Electric Field Strength Converter',
          section: 'Electricity Converters',
        }
      ),
      linear(
        [
          { key: 'v', label: 'Volt', abbr: 'V', factor: 1 },
          { key: 'mv', label: 'Millivolt', abbr: 'mV', factor: 0.001 },
          { key: 'kv', label: 'Kilovolt', abbr: 'kV', factor: 1000 },
        ],
        {
          slug: 'electric-potential',
          title: 'Electric Potential Converter',
          section: 'Electricity Converters',
        }
      ),
      linear(
        [
          { key: 'ohm', label: 'Ohm', abbr: 'ohm', factor: 1 },
          { key: 'kohm', label: 'Kiloohm', abbr: 'kohm', factor: 1000 },
          { key: 'mohm', label: 'Megaohm', abbr: 'Mohm', factor: 1_000_000 },
        ],
        {
          slug: 'electric-resistance',
          title: 'Electric Resistance Converter',
          section: 'Electricity Converters',
        }
      ),
      linear(
        [
          { key: 'ohm_m', label: 'Ohm meter', abbr: 'ohm m', factor: 1 },
          { key: 'ohm_cm', label: 'Ohm centimeter', abbr: 'ohm cm', factor: 0.01 },
        ],
        {
          slug: 'electric-resistivity',
          title: 'Electric Resistivity Converter',
          section: 'Electricity Converters',
        }
      ),
      linear(
        [
          { key: 's', label: 'Siemens', abbr: 'S', factor: 1 },
          { key: 'ms', label: 'Millisiemens', abbr: 'mS', factor: 0.001 },
          { key: 'us', label: 'Microsiemens', abbr: 'uS', factor: 0.000001 },
        ],
        {
          slug: 'electric-conductance',
          title: 'Electric Conductance Converter',
          section: 'Electricity Converters',
        }
      ),
      linear(
        [
          { key: 's_m', label: 'Siemens per meter', abbr: 'S/m', factor: 1 },
          { key: 's_cm', label: 'Siemens per cm', abbr: 'S/cm', factor: 100 },
        ],
        {
          slug: 'electric-conductivity',
          title: 'Electric Conductivity Converter',
          section: 'Electricity Converters',
        }
      ),
      linear(
        [
          { key: 'f', label: 'Farad', abbr: 'F', factor: 1 },
          { key: 'uf', label: 'Microfarad', abbr: 'uF', factor: 0.000001 },
          { key: 'nf', label: 'Nanofarad', abbr: 'nF', factor: 1e-9 },
          { key: 'pf', label: 'Picofarad', abbr: 'pF', factor: 1e-12 },
        ],
        {
          slug: 'electrostatic-capacitance',
          title: 'Electrostatic Capacitance',
          section: 'Electricity Converters',
        }
      ),
      linear(
        [
          { key: 'h', label: 'Henry', abbr: 'H', factor: 1 },
          { key: 'mh', label: 'MilliHenry', abbr: 'mH', factor: 0.001 },
          { key: 'uh', label: 'MicroHenry', abbr: 'uH', factor: 0.000001 },
        ],
        {
          slug: 'inductance',
          title: 'Inductance Converter',
          section: 'Electricity Converters',
        }
      ),
    ],
  },
  {
    title: 'Magnetism Converters',
    converters: [
      linear(
        [
          { key: 'at', label: 'Ampere-turn', abbr: 'At', factor: 1 },
          { key: 'kat', label: 'Kiloampere-turn', abbr: 'kAt', factor: 1000 },
        ],
        {
          slug: 'magnetomotive-force',
          title: 'Magnetomotive Force Converter',
          section: 'Magnetism Converters',
        }
      ),
      linear(
        [
          { key: 'am', label: 'Ampere per meter', abbr: 'A/m', factor: 1 },
          { key: 'oe', label: 'Oersted', abbr: 'Oe', factor: 79.5774715 },
        ],
        {
          slug: 'magnetic-field-strength',
          title: 'Magnetic Field Strength Converter',
          section: 'Magnetism Converters',
        }
      ),
      linear(
        [
          { key: 'wb', label: 'Weber', abbr: 'Wb', factor: 1 },
          { key: 'mwb', label: 'Milliweber', abbr: 'mWb', factor: 0.001 },
          { key: 'mx', label: 'Maxwell', abbr: 'Mx', factor: 1e-8 },
        ],
        {
          slug: 'magnetic-flux',
          title: 'Magnetic Flux Converter',
          section: 'Magnetism Converters',
        }
      ),
      linear(
        [
          { key: 't', label: 'Tesla', abbr: 'T', factor: 1 },
          { key: 'mt', label: 'MilliTesla', abbr: 'mT', factor: 0.001 },
          { key: 'g', label: 'Gauss', abbr: 'G', factor: 0.0001 },
        ],
        {
          slug: 'magnetic-flux-density',
          title: 'Magnetic Flux Density Converter',
          section: 'Magnetism Converters',
        }
      ),
    ],
  },
  {
    title: 'Radiology Converters',
    converters: [
      linear(
        [
          { key: 'gy', label: 'Gray', abbr: 'Gy', factor: 1 },
          { key: 'rad', label: 'Rad', abbr: 'rad', factor: 0.01 },
        ],
        {
          slug: 'radiation',
          title: 'Radiation Converter',
          section: 'Radiology Converters',
        }
      ),
      linear(
        [
          { key: 'bq', label: 'Becquerel', abbr: 'Bq', factor: 1 },
          { key: 'kbq', label: 'Kilobecquerel', abbr: 'kBq', factor: 1000 },
          { key: 'ci', label: 'Curie', abbr: 'Ci', factor: 3.7e10 },
          { key: 'mci', label: 'Millicurie', abbr: 'mCi', factor: 3.7e7 },
        ],
        {
          slug: 'radiation-activity',
          title: 'Radiation-Activity Converter',
          section: 'Radiology Converters',
        }
      ),
      linear(
        [
          { key: 'ckg', label: 'Coulomb per kilogram', abbr: 'C/kg', factor: 1 },
          { key: 'r', label: 'Roentgen', abbr: 'R', factor: 0.000258 },
        ],
        {
          slug: 'radiation-exposure',
          title: 'Radiation-Exposure Converter',
          section: 'Radiology Converters',
        }
      ),
      linear(
        [
          { key: 'gy', label: 'Gray', abbr: 'Gy', factor: 1 },
          { key: 'rad', label: 'Rad', abbr: 'rad', factor: 0.01 },
        ],
        {
          slug: 'radiation-absorbed-dose',
          title: 'Radiation-Absorbed Dose Converter',
          section: 'Radiology Converters',
        }
      ),
    ],
  },
  {
    title: 'Other Converters',
    converters: [
      linear(
        [
          { key: 'yocto', label: 'Yocto', abbr: 'y', factor: 1e-24 },
          { key: 'nano', label: 'Nano', abbr: 'n', factor: 1e-9 },
          { key: 'micro', label: 'Micro', abbr: 'u', factor: 1e-6 },
          { key: 'milli', label: 'Milli', abbr: 'm', factor: 1e-3 },
          { key: 'base', label: 'Base', abbr: '', factor: 1 },
          { key: 'kilo', label: 'Kilo', abbr: 'k', factor: 1e3 },
          { key: 'mega', label: 'Mega', abbr: 'M', factor: 1e6 },
          { key: 'giga', label: 'Giga', abbr: 'G', factor: 1e9 },
          { key: 'tera', label: 'Tera', abbr: 'T', factor: 1e12 },
          { key: 'peta', label: 'Peta', abbr: 'P', factor: 1e15 },
          { key: 'exa', label: 'Exa', abbr: 'E', factor: 1e18 },
          { key: 'zetta', label: 'Zetta', abbr: 'Z', factor: 1e21 },
          { key: 'yotta', label: 'Yotta', abbr: 'Y', factor: 1e24 },
        ],
        {
          slug: 'prefixes',
          title: 'Prefixes Converter',
          section: 'Other Converters',
        }
      ),
      linear(
        [
          { key: 'bps', label: 'Bits per second', abbr: 'bps', factor: 1 },
          { key: 'kbps', label: 'Kilobits per second', abbr: 'Kbps', factor: 1000 },
          { key: 'mbps', label: 'Megabits per second', abbr: 'Mbps', factor: 1_000_000 },
          { key: 'gbps', label: 'Gigabits per second', abbr: 'Gbps', factor: 1_000_000_000 },
          { key: 'tbps', label: 'Terabits per second', abbr: 'Tbps', factor: 1_000_000_000_000 },
          { key: 'bBps', label: 'Bytes per second', abbr: 'B/s', factor: 8 },
        ],
        {
          slug: 'data-transfer',
          title: 'Data Transfer Converter',
          section: 'Other Converters',
        }
      ),
      sound({
        slug: 'sound',
        title: 'Sound Converter',
        section: 'Other Converters',
        description: 'Sound pressure and SPL conversions.'
      }),
      linear(
        [
          { key: 'pt', label: 'Point', abbr: 'pt', factor: 1 },
          { key: 'pc', label: 'Pica', abbr: 'pc', factor: 12 },
          { key: 'in', label: 'Inch', abbr: 'in', factor: 72 },
          { key: 'mm', label: 'Millimeter', abbr: 'mm', factor: 2.83464567 },
          { key: 'px', label: 'Pixel (96 dpi)', abbr: 'px', factor: 0.75 },
        ],
        {
          slug: 'typography',
          title: 'Typography Converter',
          section: 'Other Converters',
        }
      ),
      linear(
        [
          { key: 'bf', label: 'Board foot', abbr: 'bf', factor: 0.002359737 },
          { key: 'ft3', label: 'Cubic foot', abbr: 'ft3', factor: 0.0283168466 },
          { key: 'm3', label: 'Cubic meter', abbr: 'm3', factor: 1 },
          { key: 'l', label: 'Liter', abbr: 'L', factor: 0.001 },
        ],
        {
          slug: 'volume-lumber',
          title: 'Volume - Lumber Converter',
          section: 'Other Converters',
        }
      ),
    ],
  },
];

export const converters = converterSections.flatMap((section) => section.converters);
export const convertersBySlug = Object.fromEntries(
  converters.map((converter) => [converter.slug, converter])
) as Record<string, Converter>;
