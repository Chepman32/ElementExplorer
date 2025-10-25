export type ElementCategory =
  | 'alkali-metal'
  | 'alkaline-earth-metal'
  | 'transition-metal'
  | 'post-transition-metal'
  | 'metalloid'
  | 'nonmetal'
  | 'halogen'
  | 'noble-gas'
  | 'lanthanide'
  | 'actinide'
  | 'unknown';

export type ElementState = 'solid' | 'liquid' | 'gas' | 'unknown';

export interface ElectronConfiguration {
  shells: number[];
  notation: string;
}

export interface Discovery {
  discoverer: string;
  year: number;
  location: string;
  etymology: string;
}

export interface PhysicalProperties {
  atomicMass: number;
  density?: number;
  meltingPoint?: number; // in Kelvin
  boilingPoint?: number; // in Kelvin
  atomicRadius?: number; // in picometers
  crystalStructure?: string;
  state: ElementState;
}

export interface ChemicalProperties {
  electronConfiguration: ElectronConfiguration;
  electronegativity?: number;
  ionizationEnergy?: number; // in kJ/mol
  oxidationStates: number[];
  electronAffinity?: number;
}

export interface Isotope {
  massNumber: number;
  abundance?: number; // percentage
  halfLife?: string;
  isRadioactive: boolean;
}

export interface Element {
  atomicNumber: number;
  symbol: string;
  name: string;
  category: ElementCategory;
  period: number;
  group: number;
  physical: PhysicalProperties;
  chemical: ChemicalProperties;
  discovery: Discovery;
  isotopes: Isotope[];
  uses: string[];
  description: string;
}
