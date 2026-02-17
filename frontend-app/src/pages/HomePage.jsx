import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAnimals } from "../features/animals/animalsSlice";
import styled from "styled-components";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const PageWrapper = styled.div`
  padding: 30px;
`;

const SectionTitle = styled.h1`
  margin-bottom: 20px;
`;

const AnimalCard = styled.div`
  background: white;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
  text-align: center;
`;

const AnimalsSlider = () => {
  const dispatch = useDispatch();
  const { animals } = useSelector(state => state.animals);

  useEffect(() => {
    dispatch(fetchAnimals());
  }, [dispatch]);

  const popularAnimals = animals.filter(a => a.isPopular).slice(0,5);

  return (
    <Swiper spaceBetween={20} slidesPerView={3}>
      {popularAnimals.map(animal => (
        <SwiperSlide key={animal.id}>
          <AnimalCard>
            <h3>{animal.name}</h3>
            <p>USD: ${animal.priceUSD}</p>
            <p>GEL: ₾{animal.priceGEL}</p>
          </AnimalCard>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

const HomePage = () => {
  return (
    <PageWrapper>
      <SectionTitle>Popular Animals</SectionTitle>
      <AnimalsSlider />
    </PageWrapper>
  );
};

export default HomePage;
