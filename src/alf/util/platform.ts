import { Platform } from 'react-native';

export function web<T>(styles: T): T | undefined {
  return Platform.OS === 'web' ? styles : undefined;
}

export function native<T>(styles: T): T | undefined {
  return Platform.OS !== 'web' ? styles : undefined;
}

export function ios<T>(styles: T): T | undefined {
  return Platform.OS === 'ios' ? styles : undefined;
}

export function android<T>(styles: T): T | undefined {
  return Platform.OS === 'android' ? styles : undefined;
}
