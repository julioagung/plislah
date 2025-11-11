
// Add method to update user name display

updateUserName(name) {
  const userNameElement = document.getElementById('userFullName');
  if (userNameElement) {
    userNameElement.textContent = name;
  }
}
