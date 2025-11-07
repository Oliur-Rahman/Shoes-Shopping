import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const initialState = {
  items: [],
  total: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;

      const existingItem = (state.items || []).find((i) => i.id === item.id);

      if (existingItem) {
        existingItem.quantity += 1;
        toast.success(`${item.name} quantity updated in cart.`);
      } else {
        state.items.push({ ...item, quantity: 1 });
        toast.success(`${item.name} added to cart.`);
      }

      state.total = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    removeFromCart: (state, action) => {

      state.items = (state.items || []).filter((i) => i.id !== action.payload);
      state.total = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    increment: (state, action) => {

      const item = (state.items || []).find((i) => i.id === action.payload);
      if (item) item.quantity += 1;
      state.total = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    decrement: (state, action) => {
   
      const item = (state.items || []).find((i) => i.id === action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
      state.total = state.items.reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },
    setQuantity: (state, action) => {
      const { id, quantity } = action.payload; 
      
      const item = (state.items || []).find((i) => i.id === id);
      
      if (item && quantity >= 1) {
        item.quantity = quantity;
      } else if (item && quantity === 0) {
        
          state.items = state.items.filter(i => i.id !== id);
      }
      
      // Recalculate total after the change
      state.total = (state.items || []).reduce(
        (sum, i) => sum + i.price * i.quantity,
        0
      );
    },

    clearCart: (state) => {
      state.items = [];
      state.total = 0;
    },
  },
});

export const { addToCart, removeFromCart, increment, decrement, clearCart , setQuantity} =
  cartSlice.actions;
export default cartSlice.reducer;