import { useDispatch, useSelector } from 'react-redux';

import type { RootState, AppDispatch } from './index';
import type { TypedUseSelectorHook } from 'react-redux';

/**
 * Typed version of useDispatch hook
 * Use throughout the app instead of plain `useDispatch`
 */
export const useAppDispatch: () => AppDispatch = useDispatch;

/**
 * Typed version of useSelector hook
 * Use throughout the app instead of plain `useSelector`
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
