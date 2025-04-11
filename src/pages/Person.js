import { useState } from "react";
import { useHistory, useRouteMatch, Link, Route, Switch } from "react-router-dom";

import AboutMe from "./HomePageLinks/AboutMe";
import ContactMe from "./HomePageLinks/ContactMe";

const Person = () => {
  const { path, url } = useRouteMatch();
  const history = useHistory();
  const [input, setInput] = useState("");

  const hundleSubmit = (e) => {
    e.preventDefault();
    history.push(`/people?name=${input}`);
  };
  return (
    <>
      <form onSubmit={hundleSubmit}>
        <input type="text" placeholder="Enter a name here and press enter" onChange={(e) => setInput(e.target.value)} value={input} />
      </form>

      <nav>
        <ul>
          <li>
            <Link to={`${url}/aboutme`}>About Me</Link>
          </li>
          <li>
            <Link to={`${url}/contactme`}>Contact Me</Link>
          </li>
        </ul>
      </nav>

      <Switch>
        <Route path={`${path}/aboutme`} component={AboutMe} />
        <Route path={`${path}/contactme`} component={ContactMe} />
      </Switch>
    </>
  );
};

export default Person;
