import React from "react";
import { Outlet } from "react-router-dom";
import styled from "styled-components";
import Sidebar from "./Sidebar";

const Wrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background-color: #f4f6f9;
`;

const Content = styled.div`
  flex: 1;
  padding: 20px 30px;
`;

const Header = styled.div`
  background-color: #ffffff;
  padding: 15px 20px;
  border-radius: 10px;
  margin-bottom: 20px;
  font-size: 20px;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
`;

const Layout = () => {
  return (
    <Wrapper>
      <Sidebar />

      <Content>
        <Header>Pet Shop Admin Panel</Header>

        {/* აქ იტვირთება გვერდები */}
        <Outlet />
      </Content>
    </Wrapper>
  );
};

export default Layout;
