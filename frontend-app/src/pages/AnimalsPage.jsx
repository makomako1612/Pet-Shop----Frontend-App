import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import styled from "styled-components";

import { fetchAnimals } from "../features/animals/animalsSlice";
import AnimalForm from "../features/animals/AnimalForm";
import AnimalsList from "../features/animals/AnimalsList";

const Container = styled.div`
  padding: 30px;
`;

const Title = styled.h1`
  margin-bottom: 20px;
  font-size: 28px;
  font-weight: 600;
`;

const AnimalsPage = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchAnimals());
  }, [dispatch]);

  return (
    <Container>
      <Title>Animals Management</Title>

      {/* Form */}
      <AnimalForm />

      {/* List */}
      <AnimalsList />
    </Container>
  );
};

export default AnimalsPage;
