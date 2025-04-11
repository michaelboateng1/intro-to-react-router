import { useLocation } from "react-router-dom";
const PeopleList = () => {
  const query = new URLSearchParams(useLocation().search);
  return (
    <>
      <h1>People List</h1>
      <h3>Name: {query.get("name")}</h3>
    </>
  );
};

export default PeopleList;
