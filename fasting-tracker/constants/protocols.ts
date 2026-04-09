import { FastingProtocol } from '../types/fasting';

export const PROTOCOL_DETAILS: Record<
  FastingProtocol,
  { fastingHours: number; eatingHours: number; label: string; description: string }
> = {
  '12:12': {
    fastingHours: 12,
    eatingHours: 12,
    label: '12:12',
    description: 'Beginner friendly. Fast overnight for 12 hours.',
  },
  '14:10': {
    fastingHours: 14,
    eatingHours: 10,
    label: '14:10',
    description: 'A gentle step up from 12:12. Great for most people.',
  },
  '16:8': {
    fastingHours: 16,
    eatingHours: 8,
    label: '16:8',
    description: 'The most popular protocol. Skip breakfast.',
  },
  '18:6': {
    fastingHours: 18,
    eatingHours: 6,
    label: '18:6',
    description: 'Intermediate. Narrower eating window.',
  },
  '20:4': {
    fastingHours: 20,
    eatingHours: 4,
    label: '20:4',
    description: 'Advanced. Only a 4-hour eating window.',
  },
  '24:0': {
    fastingHours: 24,
    eatingHours: 0,
    label: '24:0',
    description: 'One meal a day (OMAD). For experienced fasters.',
  },
};

export const DEFAULT_PROTOCOL: FastingProtocol = '16:8';
