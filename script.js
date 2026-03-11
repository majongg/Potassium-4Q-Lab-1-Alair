
function validateForm() {
    let student = document.forms["checkout"]["user"].value;
    document.forms["checkout"]["user"].value = user.trim();
    if (user.trim() === "") {
        alert("Enter name!");
        return false;
    }

    return true;
}