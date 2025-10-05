var myImage = document.querySelector("img");

myImage.onclick = function () {
    var mySrs = myImage.getAttribute("src");
    if (mySrs === "images/max3.jpg") {
        myImage.setAttribute("src", "images/mak3V2.jpg")
    } else {
        myImage.setAttribute("src", "images/max3.jpg")
    }
};

var myBut = document.querySelector("button");
myBut.onclick = function () {
    setUserName();
}
var myHead = document.querySelector("h1")

function setUserName() {
    var myname = prompt("hello! please, enter your name: ");
    localStorage.setItem("name", myname);
    myHead.textContent = "Max Payne is cool, " + myname;
}

if(!localStorage.getItem("name")) {
    setUserName();
} else {
    var StoredName = localStorage.getItem("name");
        myHead.textContent = "Max Payne is cool, " + StoredName;
}
