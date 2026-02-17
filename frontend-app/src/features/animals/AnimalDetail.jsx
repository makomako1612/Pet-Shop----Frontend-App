import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import styled from "styled-components";

const PageWrapper = styled.div`
  padding: 30px;
  min-height: 100vh;
  background-color: #f4f6f9;
`;

const Card = styled.div`
  background: white;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
  max-width: 600px;
  margin: 0 auto;
`;

const Title = styled.h1`
  margin-bottom: 15px;
`;

const Label = styled.p`
  font-weight: bold;
  margin: 5px 0;
`;

const Value = styled.span`
  font-weight: normal;
`;

const AnimalDetail = () => {
  const { id } = useParams();
  const animal = useSelector(state =>
    state.animals.animals.find(a => String(a.id) === String(id))
  );

  if (!animal) {
    return (
      <PageWrapper>
        <p>Animal not found.</p>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <Card>
        <Title>{animal.name}</Title>
        <Label>Price USD: <Value>${animal.priceUSD}</Value></Label>
        <Label>Price GEL: <Value>₾{animal.priceGEL}</Value></Label>
        <Label>Stock: <Value>{animal.stock}</Value></Label>
        <Label>Popular: <Value>{animal.isPopular ? "Yes" : "No"}</Value></Label>
        <Label>Description:</Label>
        <Value>{animal.description || "No description provided."}</Value>
      </Card>
    </PageWrapper>
  );
};

export default AnimalDetail;
