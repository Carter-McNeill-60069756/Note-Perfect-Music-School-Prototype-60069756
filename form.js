document.getElementById('sign-in').addEventListener('submit', function(event) {
  //This will define all the required fields
  var requiredFields = [
    document.getElementById('username')
    document.getElementById('pwd')
  ];

  //The next set of code will loop all the fields to see if they're empty
  for (var i = 0; i < requiredFields.length; i++) {
    if (requiredFields[i].value.trim() === "") {
      event.preventDefault();
      alert("Please fill out all the required fields in all the sections.");
      requiredFields[i].focus();
      break;
    }
  }
});

document.getElementById('sign-up').addEventListener('submit', function(event) {
  //This will define all the required fields
  var requiredFields = [
    document.getElementById('username')
    document.getElementById('email')
    document.getElementById('pwd')
  ];

  //The next set of code will loop all the fields to see if they're empty
  for (var i = 0; i < requiredFields.length; i++) {
    if (requiredFields[i].value.trim() === "") {
      event.preventDefault();
      alert("Please fill out all the required fields in all the sections.");
      requiredFields[i].focus();
      break;
    }
  }
});

document.getElementById('newsletter').addEventListener('submit', function(event) {
  //This will define all the required fields
  var requiredFields = [
    document.getElementById('username')
    document.getElementById('email')
  ];

  //The next set of code will loop all the fields to see if they're empty
  for (var i = 0; i < requiredFields.length; i++) {
    if (requiredFields[i].value.trim() === "") {
      event.preventDefault();
      alert("Please fill out all the required fields in all the sections.");
      requiredFields[i].focus();
      break;
    }
  }
});
