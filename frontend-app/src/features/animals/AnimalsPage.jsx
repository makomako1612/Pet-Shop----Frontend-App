import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import styled from "styled-components";
import { fetchAnimals } from "./animalsSlice";
import AnimalCard from "../../components/AnimalCard";

const PageWrapper = styled.div`
  padding: 30px;
`;

const AnimalsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill,minmax(200px,1fr));
  gap: 20px;
`;

const AnimalsPage = () => {
  const dispatch = useDispatch();
  const { animals, loading, error } = useSelector(state => state.animals);

  useEffect(() => {
    dispatch(fetchAnimals());
  }, [dispatch]);

  if(loading) return <p>Loading...</p>;
  if(error) return <p>Error: {error}</p>;

  return (
    <PageWrapper>
      <h1>All Animals</h1>
      <AnimalsGrid>
        {animals.map(a => <AnimalCard key={a.id} animal={a} />)}
      </AnimalsGrid>
    </PageWrapper>
  );
};

export default AnimalsPage;
