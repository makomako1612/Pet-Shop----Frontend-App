import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, updateQuantity, clearCart } from "../features/cart/cartSlice";
import styled from "styled-components";

const PageWrapper = styled.div`
  padding: 30px;
`;

const CartItem = styled.div`
  background: white;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
`;

const Button = styled.button`
  padding: 8px 12px;
  margin-left: 10px;
  cursor: pointer;
`;

const CartPage = () => {
  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart.items);

  const handleBuyNow = () => {
    alert("Purchase simulated! Cart cleared.");
    dispatch(clearCart());
  };

  return (
    <PageWrapper>
      <h1>Cart</h1>
      {cart.length === 0 ? <p>Cart is empty</p> :
      <>
        {cart.map(item => (
          <CartItem key={item.animal_id}>
            <div>
              <strong>{item.name}</strong> - ${item.priceUSD} / ₾{item.priceGEL}
              <br />
              Quantity:
              <input
                type="number"
                min="1"
                max={item.stock}
                value={item.quantity}
                onChange={e => dispatch(updateQuantity({ id: item.animal_id, quantity: Number(e.target.value) }))}
                style={{ width: "50px", marginLeft: "5px" }}
              />
            </div>
            <Button onClick={() => dispatch(removeFromCart(item.animal_id))}>Remove</Button>
          </CartItem>
        ))}
        <Button onClick={handleBuyNow}>Buy Now</Button>
      </>}
    </PageWrapper>
  );
};

export default CartPage;
