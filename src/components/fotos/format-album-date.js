const monthNames = [
  "januari",
  "februari",
  "maart",
  "april",
  "mei",
  "juni",
  "juli",
  "augustus",
  "september",
  "oktober",
  "november",
  "december",
];

const formatAlbumDate = (year, month) => {
  const monthNumber = Number(month);
  const monthName =
    Number.isInteger(monthNumber) && monthNumber >= 1 && monthNumber <= 12
      ? monthNames[monthNumber - 1]
      : month;

  return `${monthName} ${year}`;
};

export default formatAlbumDate;
