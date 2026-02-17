import styled from "styled-components";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { addToWishlist } from "../features/wishlist/wishlistSlice";

const Card = styled.div`
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  text-align: center;
`;

const Button = styled.button`
  margin: 5px;
  padding: 8px 12px;
  border-radius: 5px;
  cursor: pointer;
  border: none;
  color: white;
  background-color: #0077ff;

  &:hover { background-color: #005edc; }
`;

const AnimalCard = ({ animal }) => {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    if(animal.stock > 0){
      dispatch(addToCart({
        animal_id: animal.id,
        name: animal.name,
        priceUSD: animal.priceUSD,
        priceGEL: animal.priceGEL,
        stock: animal.stock
      }));
    } else {
      alert("Out of stock!");
    }
  };

  const handleAddToWishlist = () => {
    dispatch(addToWishlist({
      animal_id: animal.id,
      name: animal.name,
      priceUSD: animal.priceUSD,
      priceGEL: animal.priceGEL
    }));
  };

  return (
    <Card>
      <h3>{animal.name}</h3>
      <p>USD: ${animal.priceUSD}</p>
      <p>GEL: ₾{animal.priceGEL}</p>
      <Button onClick={handleAddToCart}>Add to Cart</Button>
      <Button onClick={handleAddToWishlist}>Wishlist</Button>
    </Card>
  );
};

export default AnimalCard;
