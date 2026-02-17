import styled from "styled-components";

const HeaderWrapper = styled.header`
  width: 100%;
  background-color: #1e1e2f;
  color: white;
  padding: 15px 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
`;

const Logo = styled.h1`
  font-size: 22px;
  margin: 0;
`;

const UserInfo = styled.div`
  font-size: 16px;
`;

const Header = ({ userName }) => {
  return (
    <HeaderWrapper>
      <Logo>Admin Panel</Logo>
      <UserInfo>{userName ? `Hello, ${userName}` : "Welcome"}</UserInfo>
    </HeaderWrapper>
  );
};

export default Header;
