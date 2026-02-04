const Pizza = (props) => {
  return (
    <div className="pizza">
      <h1>{props.name}</h1>
      <img
        src={props.image ? props.image : "https://picsum.photos/228"}
        alt={props.name}
      />
      <p>{props.desc}</p>
    </div>
  );
};

export default Pizza;
