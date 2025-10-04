let distance = prompt("Enter the distance in km:");
let transport = prompt("Enter transport type (bus, train, cab):");

let farePerKm;
switch (transport) {
    case "bus":
        farePerKm = 7;
        break;
    case "train":
        farePerKm = 5;
        break;
    case "cab":
        farePerKm = 15;
        break;
    default:
        alert("Invalid transport type!");
        farePerKm = 0;
}

if (farePerKm > 0) {
    let totalFare = distance * farePerKm;
    alert("Total fare for " + distance + " km by " + transport + " is: " + totalFare);
}