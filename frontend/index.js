var users = [
    {
        "name" : "John Doe",
        "gender" : "Male",
        "image" : "john.png"
    },
    {
        "name" : "Jane Doe",
        "gender" : "Female",
        "image" : "jane.png"
    }
]

var curId = 0;

function toggleUser(){
    curId = (curId+1) % users.length;
    var userImage = document.getElementById("user-image");
    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");

    userImage.src = users[curId].image;
    userName.innerHTML = users[curId].name;
    userGender.innerHTML = users[curId].gender;
}

function randomUser(){
    fetch('https://randomuser.me/api/')
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var user = data.results[0];
        var userImage = document.getElementById("user-image");
        var userName = document.getElementById("user-name");
        var userGender = document.getElementById("user-gender"); 

        userImage.src = user.picture.large;
        userName.innerHTML = user.name.first + " " + user.name.last;
        userGender.innerHTML = user.gender;
    })
    .catch(function(err){
        console.log(err);
    })  
}