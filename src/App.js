import { Route, Switch } from "react-router-dom";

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
  return (
    <>
      <NavBar />
      <Switch>
        <Route path="/" exact component={Home} />
        <Route path="/about">
          <About />
        </Route>
        <Route path="/contact" component={Contact} />
        <Route path="/people" component={PeopleList} />
        <Route path="/person" component={Person} />
        <Route path="*" component={NotFound} />
      </Switch>
    </>
  );
};

export default App;
