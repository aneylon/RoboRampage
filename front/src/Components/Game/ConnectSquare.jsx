import "./ConnectFour.css";

const ConnectSquare = ({ id, value, click }) => {
  let classes = "connect-square";
  if (value === "red") classes = classes + " red";
  else if (value === "blue") classes = classes + " blue";

  return <button className={classes} onClick={click}></button>;
};

export default ConnectSquare;
