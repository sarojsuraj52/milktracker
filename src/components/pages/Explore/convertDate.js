const convertDate = (date) => {
  const options = {
    month: "long",
    day: "numeric",
    year: "numeric",
  };

  const formattedDate = new Date(date).toLocaleDateString("en-IN", options);
  return formattedDate
};

export default convertDate;
