import styled from "styled-components";

const FooterWrapper = styled.footer`
  width: 100%;
  background-color: #1e1e2f;
  color: white;
  padding: 15px 30px;
  text-align: center;
  position: relative;
  bottom: 0;
  margin-top: auto;
  font-size: 14px;
  box-shadow: 0 -2px 6px rgba(0, 0, 0, 0.2);
`;

const Footer = () => {
  return (
    <FooterWrapper>
      &copy; {new Date().getFullYear()} Admin Panel. All rights reserved.
    </FooterWrapper>
  );
};

export default Footer;
