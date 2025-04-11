import { Route, Switch, Redirect } from "react-router-dom";
import { useState } from "react";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import PeopleList from "./pages/PeopleList";
import Person from "./pages/Person";
import NotFound from "./pages/NotFound";

// Components
import NavBar from "./components/NavBar";

const App = () => {
  const [login, setLogin] = useState(false);
  return (
    <>
      <NavBar />
      <Switch>
        <Route path="/" exact>
          <Home />
          <div>
            <button onClick={() => setLogin(!login)}>{login ? "Log out" : "Login"}</button>
          </div>
        </Route>
        <Route path="/about">
          <About />
        </Route>
        <Route path="/contact" component={Contact} />
        <Route path="/person">{login ? <Person /> : <Redirect to="/" />}</Route>
        <Route path="/people">{login ? <PeopleList /> : <Redirect to="/" />}</Route>
        <Route path="*" component={NotFound} />
      </Switch>
    </>
  );
};

export default App;
