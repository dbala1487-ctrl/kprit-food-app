import { createSlice } from "@reduxjs/toolkit";
// Import createSlice to create cart reducers


let cartSlice = createSlice({
  // Create a cart slice

    name: "cart",
    initialState: [], 
    // Set the initial cart as empty
    reducers: {
        addToCart: (state, action) => {
          // Add product to the cart
           let existingItem = state.find( item => item.name === action.payload.name)
           // Check whether the product already exists
            if(existingItem)
            {   existingItem.quantity += 1;
              // Increase quantity if product already exists

               
            }
            else{
                let finalObject = {...action.payload,quantity:1};
                state.push(finalObject);
            }
        },
        removeFromCart: (state, action) => {
          

// Remove product from the cart

      let itemindex = state.findIndex(
        (item) => item.name === action.payload.name
      );
      if (itemindex != -1) {
        state.splice(itemindex, 1);
      }
    },
 incrementCart: (state, action) => {
  // Increase product quantity
  

  let item = state.find(
    // Find the selected product
    (item) => item.name === action.payload.name
  );
  if (item) {
    item.quantity += 1;
  }
},
decrementCart: (state, action) => {
  // Decrease product quantity
  let itemindex = state.findIndex(
    (item) => item.name === action.payload.name
  );

  if (itemindex !== -1) {
    if (state[itemindex].quantity > 1) {
      // Decrease quantity if it is greater than 1
      state[itemindex].quantity -= 1;
      // Remove the product if quantity becomes 0

    } else {
      state.splice(itemindex, 1);
    }
  }
},
clearCart: (state)=>(
  // Clear all products from the cart

      state =  [] 
)
    }
});

export const {addToCart, removeFromCart,incrementCart,decrementCart,clearCart} = cartSlice.actions; 
// Export all cart actions
//Export the slice then imported by store 
export default cartSlice.reducer