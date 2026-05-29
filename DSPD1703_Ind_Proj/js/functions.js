/*
    Student     : HEMENDHRAN A/L SUBRAMANIAM
    Section     : 37
    Matric No.  : A25DW0326
*/

// THis function does header animation triggered by scrolling
window.onscroll = function()
{
    var navbar = document.getElementById("myHeader");

    // Check if the navbar element exists on the current page to prevent errors
    if (navbar) {
        if (window.scrollY > 50) { navbar.classList.add("shrink"); }
        else                     { navbar.classList.remove("shrink"); }}
};

// The function switches pages
function switchPage(pageName)
{   window.location.href = pageName; }
