import { useDispatch, useSelector } from "react-redux";
import { removeFromWishlist } from "../features/wishlist/wishlistSlice";
import { addToCart } from "../features/cart/cartSlice";
import styled from "styled-components";

const PageWrapper = styled.div`
  padding: 30px;
`;

const Item = styled.div`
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

const WishlistPage = () => {
  const dispatch = useDispatch();
  const wishlist = useSelector(state => state.wishlist.items);

  const handleAddToCart = (item) => {
    if(item.stock > 0){
      dispatch(addToCart({...item}));
      dispatch(removeFromWishlist(item.animal_id));
    } else {
      alert("Out of stock!");
    }
  };

  return (
    <PageWrapper>
      <h1>Wishlist</h1>
      {wishlist.length === 0 ? <p>Wishlist is empty</p> :
        wishlist.map(item => (
          <Item key={item.animal_id}>
            <div>{item.name} - ${item.priceUSD} / ₾{item.priceGEL}</div>
            <div>
              <Button onClick={() => handleAddToCart(item)}>Add to Cart</Button>
              <Button onClick={() => dispatch(removeFromWishlist(item.animal_id))}>Remove</Button>
            </div>
          </Item>
        ))
      }
    </PageWrapper>
  );
};

export default WishlistPage;
