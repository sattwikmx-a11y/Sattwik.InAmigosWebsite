document.addEventListener("DOMContentLoaded", function() {
    console.log("InAmigos NGO Website Loaded 🚀");

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {
            alert("Thank you for supporting InAmigos NGO 💙");
        });
    });
});