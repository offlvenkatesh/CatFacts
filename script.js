function getCatFact() {
  fetch("https://meowfacts.herokuapp.com/")
    .then(response => response.json())
    .then(data => {
        const myFact = document.getElementById("cat-fact");
        myFact.textContent =data.data;
      console.log(data); 
    })
    .catch(error => {
      console.log("Error", error);
    });
}
