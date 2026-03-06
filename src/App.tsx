import type { JSX } from "react";
import RoutesService from "./routes";
import GlobalStyle from "./styles/global";

const App = (): JSX.Element => {
  return (
    <>
      <GlobalStyle />
      <RoutesService />
    </>
  );
};

export default App;
