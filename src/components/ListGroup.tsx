function ListGroup() {
  let items = ["New York", "San Francisco", "Tokyo", "London", "Paris"];
  items = [];
  //const message = items.length === 0 ? <p>Nessun elemento trovat </p> : null
  
  //oppure 
  /*const getMessage = () => {
    return items.length === 0 ? <p>Nessun elemento trovato</p>: null
  }
    */
  return (
    <>
      <h1>List</h1>
      {items.length===0 && <p>Nessun elemento trovato</p>}
      <ul className="list-group">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
