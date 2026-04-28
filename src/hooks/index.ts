import { useState, useEffect, useRef, useCallback } from 'react';
import { RequestState, RequestStatus, UseAsyncOptions } from '../types';
import { delay } from '../utils';

export function useDebounce<T>(value: T, delayMs: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delayMs]);

  return debouncedValue;
}

export function useDebounceCallback<T extends (...args: any[]) => any>(
  callback: T,
  delayMs: number = 300
): (...args: Parameters<T>) => void {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  return useCallback((...args: Parameters<T>) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      callbackRef.current(...args);
      timeoutRef.current = null;
    }, delayMs);
  }, [delayMs]);
}

export function useThrottleCallback<T extends (...args: any[]) => any>(
  callback: T,
  limitMs: number = 300
): (...args: Parameters<T>) => void {
  const inThrottleRef = useRef(false);
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  return useCallback((...args: Parameters<T>) => {
    if (!inThrottleRef.current) {
      callbackRef.current(...args);
      inThrottleRef.current = true;
      
      setTimeout(() => {
        inThrottleRef.current = false;
      }, limitMs);
    }
  }, [limitMs]);
}

export function useAsync<T>(
  asyncFn: () => Promise<T>,
  options: UseAsyncOptions<T> = {}
): RequestState<T> & { 
  refetch: () => Promise<void>;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
} {
  const { 
    initialData = null, 
    enabled = true,
    retry = 0,
    retryDelay = 1000,
    onSuccess,
    onError
  } = options;

  const [state, setState] = useState<RequestState<T>>({
    data: initialData,
    status: enabled ? 'loading' : 'idle',
    error: null
  });

  const retryCountRef = useRef(0);
  const mountedRef = useRef(true);

  const execute = useCallback(async () => {
    if (!mountedRef.current) return;

    setState(prev => ({ ...prev, status: 'loading', error: null }));

    try {
      const data = await asyncFn();
      
      if (!mountedRef.current) return;
      
      setState({
        data,
        status: 'success',
        error: null
      });

      onSuccess?.(data);
      retryCountRef.current = 0;
    } catch (err) {
      if (!mountedRef.current) return;

      const error = err instanceof Error ? err : new Error(String(err));
      
      if (retryCountRef.current < retry) {
        retryCountRef.current++;
        await delay(retryDelay);
        execute();
        return;
      }

      setState(prev => ({
        ...prev,
        status: 'error',
        error
      }));

      onError?.(error);
    }
  }, [asyncFn, retry, retryDelay, onSuccess, onError]);

  useEffect(() => {
    if (enabled) {
      execute();
    }

    return () => {
      mountedRef.current = false;
    };
  }, [enabled, execute]);

  const refetch = useCallback(async () => {
    retryCountRef.current = 0;
    await execute();
  }, [execute]);

  return {
    ...state,
    refetch,
    isLoading: state.status === 'loading',
    isSuccess: state.status === 'success',
    isError: state.status === 'error'
  };
}

export function useLoadingStabilizer(
  isLoading: boolean,
  minLoadingTime: number = 500
): boolean {
  const [stabilizedLoading, setStabilizedLoading] = useState(isLoading);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);

  useEffect(() => {
    if (isLoading) {
      if (!startTimeRef.current) {
        startTimeRef.current = Date.now();
      }
      setStabilizedLoading(true);
      
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    } else {
      const elapsed = startTimeRef.current 
        ? Date.now() - startTimeRef.current 
        : 0;
      
      if (elapsed < minLoadingTime) {
        const remaining = minLoadingTime - elapsed;
        timerRef.current = setTimeout(() => {
          setStabilizedLoading(false);
          startTimeRef.current = null;
        }, remaining);
      } else {
        setStabilizedLoading(false);
        startTimeRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [isLoading, minLoadingTime]);

  return stabilizedLoading;
}

export function usePrevious<T>(value: T): T | undefined {
  const prevRef = useRef<T>();

  useEffect(() => {
    prevRef.current = value;
  }, [value]);

  return prevRef.current;
}
