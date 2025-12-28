var firstName = "Jane"
var lastName = "Doe"
var birthYear = 1990
var isLoggedIn = true

function createUserProfile(userBirthYear,userName){
    const age = 2025 - userBirthYear;
    const profileSummary = `Welcome, ${userName}! You are ${age} years old.`;
    return profileSummary;

}

var fullName = firstName+ " "+lastName
var userMessage = createUserProfile(birthYear,fullName)
console.log(userMessage)
var statusMessage = isLoggedIn ? "Status: Online" : "Status: Offline"
console.log(statusMessage)