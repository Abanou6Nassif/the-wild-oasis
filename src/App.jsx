import styled from "styled-components";
import GlobalStyles from "./styles/GlobalStyles";
import Button from "./ui/Button";
import Input from "./ui/Input";
import Heading from "./ui/Heading";

const StyledApp = styled.main`
  background-color: orangered;
  padding: 20px;
`;

function App() {
  return (
    <>
      <GlobalStyles />
      <StyledApp>
        <Heading as="h1">Hellow world</Heading>
        <Heading as="h2">Hellow world</Heading>
        <Heading as="h3">Hellow world</Heading>
        <Input type="number" placeholder="Number of guests" />
        <Button>Bibo</Button>
      </StyledApp>
    </>
  );
}

export default App;
