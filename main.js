function titleCase(str) {
  const words = str.toLowerCase().split(' ');

  const capitalizeWord = word => word.charAt(0).toUpperCase() + word.slice(1);

  return words.map(capitalizeWord).join(' ');
}
