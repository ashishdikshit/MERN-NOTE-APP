export const getInitials = (name) => {
  if (!name) return "";

  const words = name.split(" "); // Here we split the name into an array of words like ["John", "Doe"]
  let insitials = "";
  for (
    let i = 0;
    i < Math.min(words.length, 2);
    i++ // Here we loop through the array of words and add the first letter of each word to the initials variable
  ) {
    insitials += words[i].charAt(0);
  }
  return insitials.toUpperCase();
};

// export const validateEmail = (email) => {
//   const regex =
//     /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
//   return regex.test(String(email).toLowerCase());
// };

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};
