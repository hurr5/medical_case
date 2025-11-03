'use client';

import { createContext, useContext, useReducer, useEffect, ReactNode, useCallback } from 'react';
import type { Product, CartItem } from '@/types';
import { useToast } from '@/hooks/use-toast';

interface AppState {
  cart: CartItem[];
  comparisonItems: Product[];
}

type AppAction =
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'ADD_TO_COMPARISON'; payload: Product }
  | { type: 'REMOVE_FROM_COMPARISON'; payload: string }
  | { type: 'SET_STATE'; payload: AppState };

interface AppContextType extends AppState {
  dispatch: React.Dispatch<AppAction>;
  addToCart: (product: Product) => void;
  addToComparison: (product: Product) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'SET_STATE':
      return action.payload;
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(
        (item) => item.product.id === action.payload.id
      );
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.product.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { product: action.payload, quantity: 1 }],
      };
    }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter((item) => item.product.id !== action.payload),
      };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.product.id === action.payload.productId
              ? { ...item, quantity: action.payload.quantity }
              : item
          )
          .filter((item) => item.quantity > 0),
      };
    case 'CLEAR_CART':
      return {
        ...state,
        cart: [],
      };
    case 'ADD_TO_COMPARISON': {
       if (state.comparisonItems.find(p => p.id === action.payload.id)) {
        return state;
      }
      if (state.comparisonItems.length >= 3) {
        // Optionally notify user that limit is reached
        return state;
      }
      return {
        ...state,
        comparisonItems: [...state.comparisonItems, action.payload],
      };
    }
    case 'REMOVE_FROM_COMPARISON':
      return {
        ...state,
        comparisonItems: state.comparisonItems.filter(
          (item) => item.id !== action.payload
        ),
      };
    default:
      return state;
  }
};

const initialState: AppState = {
  cart: [],
  comparisonItems: [],
};

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedState = localStorage.getItem('mediMarketplaceState');
      if (storedState) {
        dispatch({ type: 'SET_STATE', payload: JSON.parse(storedState) });
      }
    } catch (error) {
      console.error('Failed to load state from localStorage', error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('mediMarketplaceState', JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save state to localStorage', error);
    }
  }, [state]);
  
  const addToCart = useCallback((product: Product) => {
    dispatch({ type: 'ADD_TO_CART', payload: product });
    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
      duration: 3000,
    });
  }, [toast]);

  const addToComparison = useCallback((product: Product) => {
    if (state.comparisonItems.find(p => p.id === product.id)) {
        toast({
            title: 'Already in Compare List',
            description: `${product.name} is already in your comparison list.`,
            variant: 'destructive',
            duration: 3000,
        });
        return;
    }
    if (state.comparisonItems.length >= 3) {
        toast({
            title: 'Comparison Limit Reached',
            description: 'You can only compare up to 3 items at a time.',
            variant: 'destructive',
            duration: 3000,
        });
        return;
    }
    dispatch({ type: 'ADD_TO_COMPARISON', payload: product });
    toast({
      title: 'Added to comparison',
      description: `${product.name} has been added to your comparison list.`,
      duration: 3000,
    });
  }, [state.comparisonItems, toast]);

  return (
    <AppContext.Provider value={{ ...state, dispatch, addToCart, addToComparison }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
