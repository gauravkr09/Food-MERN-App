/* eslint-disable react-refresh/only-export-components */
import axios from "axios";
import PropTypes from "prop-types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { toast } from "react-toastify";

export const StoreContext = createContext(null);

const API_URL = String(import.meta.env.VITE_API_URL || "http://localhost:9000").replace(
  /\/$/,
  ""
);

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error("useStore must be used inside StoreContextProvider");
  }
  return context;
};

const StoreContextProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState({});
  const [foodList, setFoodList] = useState([]);
  const [loadingFoods, setLoadingFoods] = useState(true);
  const [foodError, setFoodError] = useState("");
  const [token, setTokenState] = useState(() => localStorage.getItem("token") || "");
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });
  const [promoCode, setPromoCode] = useState("");

  const authHeaders = useCallback(
    () => ({ Authorization: "Bearer " + token }),
    [token]
  );

  const authenticate = useCallback(
    async (nextToken, nextUser) => {
      const headers = { Authorization: "Bearer " + nextToken };
      const guestCart = { ...cartItems };
      let mergedCart = guestCart;

      try {
        const response = await axios.get(API_URL + "/api/cart", { headers });
        const serverCart = response.data.cartData || {};
        mergedCart = { ...serverCart };
        Object.entries(guestCart).forEach(([itemId, quantity]) => {
          mergedCart[itemId] = Math.min(
            50,
            Number(serverCart[itemId] || 0) + Number(quantity)
          );
        });
        await Promise.all(
          Object.entries(mergedCart).map(([itemId, quantity]) =>
            axios.put(API_URL + "/api/cart", { itemId, quantity }, { headers })
          )
        );
      } catch {
        mergedCart = guestCart;
      }

      localStorage.setItem("token", nextToken);
      localStorage.setItem("user", JSON.stringify(nextUser));
      setCartItems(mergedCart);
      setTokenState(nextToken);
      setUser(nextUser);
    },
    [cartItems]
  );

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setTokenState("");
    setUser(null);
    setCartItems({});
    setPromoCode("");
  }, []);

  const resolveImageUrl = useCallback((image) => {
    if (!image) return "/placeholder.gif";
    if (/^https?:\/\//i.test(image)) return image;
    return API_URL + (image.startsWith("/") ? image : "/" + image);
  }, []);

  const fetchFoodList = useCallback(async () => {
    setLoadingFoods(true);
    setFoodError("");
    try {
      const response = await axios.get(API_URL + "/api/foods");
      setFoodList(response.data.data || []);
    } catch (error) {
      setFoodError("Unable to load the menu. Confirm that the backend server is running.");
    } finally {
      setLoadingFoods(false);
    }
  }, []);

  const fetchCart = useCallback(async () => {
    if (!token) {
      setCartItems({});
      return;
    }
    try {
      const response = await axios.get(API_URL + "/api/cart", {
        headers: authHeaders(),
      });
      setCartItems(response.data.cartData || {});
    } catch (error) {
      if (error.response && error.response.status === 401) {
        logout();
        toast.info("Your session expired. Please log in again.");
      } else {
        toast.error("Unable to load your cart");
      }
    }
  }, [authHeaders, logout, token]);

  useEffect(() => {
    fetchFoodList();
  }, [fetchFoodList]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (itemId) => {
    const previousCart = cartItems;
    setCartItems((current) => ({
      ...current,
      [itemId]: Number(current[itemId] || 0) + 1,
    }));
    if (!token) return;

    try {
      const response = await axios.post(
        API_URL + "/api/cart/add",
        { itemId },
        { headers: authHeaders() }
      );
      setCartItems(response.data.cartData || {});
    } catch (error) {
      setCartItems(previousCart);
      toast.error(error.response?.data?.message || "Unable to add this item");
    }
  };

  const removeFromCart = async (itemId) => {
    const previousCart = cartItems;
    setCartItems((current) => {
      const next = { ...current };
      const quantity = Number(next[itemId] || 0) - 1;
      if (quantity > 0) next[itemId] = quantity;
      else delete next[itemId];
      return next;
    });
    if (!token) return;

    try {
      const response = await axios.post(
        API_URL + "/api/cart/remove",
        { itemId },
        { headers: authHeaders() }
      );
      setCartItems(response.data.cartData || {});
    } catch (error) {
      setCartItems(previousCart);
      toast.error(error.response?.data?.message || "Unable to update your cart");
    }
  };

  const updateCartQuantity = async (itemId, quantity) => {
    const safeQuantity = Math.max(0, Math.min(50, Number(quantity) || 0));
    const previousCart = cartItems;
    setCartItems((current) => {
      const next = { ...current };
      if (safeQuantity) next[itemId] = safeQuantity;
      else delete next[itemId];
      return next;
    });
    if (!token) return;

    try {
      const response = await axios.put(
        API_URL + "/api/cart",
        { itemId, quantity: safeQuantity },
        { headers: authHeaders() }
      );
      setCartItems(response.data.cartData || {});
    } catch (error) {
      setCartItems(previousCart);
      toast.error(error.response?.data?.message || "Unable to update your cart");
    }
  };

  const getSubtotal = useCallback(() => {
    return Object.entries(cartItems).reduce((total, [itemId, quantity]) => {
      const food = foodList.find((item) => item._id === itemId);
      return food ? total + food.price * Number(quantity) : total;
    }, 0);
  }, [cartItems, foodList]);

  const getCartSummary = useCallback(() => {
    const subtotal = getSubtotal();
    const discount = promoCode === "RASOII10" ? Math.round(subtotal * 0.1) : 0;
    const deliveryFee = subtotal > 0 ? 69 : 0;
    return {
      subtotal,
      discount,
      deliveryFee,
      total: Math.max(0, subtotal - discount + deliveryFee),
    };
  }, [getSubtotal, promoCode]);

  const applyPromoCode = (value) => {
    const normalized = String(value || "").trim().toUpperCase();
    if (normalized === "RASOII10") {
      setPromoCode(normalized);
      return { success: true, message: "10% discount applied" };
    }
    setPromoCode("");
    return { success: false, message: "This promo code is not valid" };
  };

  const clearCartAfterOrder = useCallback(() => {
    setCartItems({});
    setPromoCode("");
  }, []);

  const contextValue = {
      API_URL,
      addToCart,
      applyPromoCode,
      authHeaders,
      authenticate,
      cartItems,
      clearCartAfterOrder,
      fetchFoodList,
      foodError,
      foodList,
      food_list: foodList,
      getCartSummary,
      getTotalCartAmount: getSubtotal,
      loadingFoods,
      logout,
      promoCode,
      removeFromCart,
      resolveImageUrl,
      token,
      updateCartQuantity,
      user,
    };

  return <StoreContext.Provider value={contextValue}>{children}</StoreContext.Provider>;
};

StoreContextProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default StoreContextProvider;
