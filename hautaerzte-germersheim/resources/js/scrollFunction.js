var z = window.matchMedia("(min-width: 992px)");
var x = window.matchMedia("(min-width: 557px)");
var y = window.matchMedia("(max-width: 556px)");

window.onscroll = function() {scrollFunction()};


function scrollFunction() {
    if (z.matches) {

        if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
            document.getElementById("logoMenuBar").style.backgroundColor = "transparent";
            document.getElementById("NavBar").style.marginTop = "50px";
            document.getElementById("lockproofbar").style.marginTop = "50px";

        } else {

            document.getElementById("logoMenuBar").style.backgroundColor = "transparent";
            document.getElementById("NavBar").style.marginTop = "50px";
            document.getElementById("lockproofbar").style.marginTop = "50px";

        }

    } else if (x.matches) {
        
        if (document.body.scrollTop > 25 || document.documentElement.scrollTop > 25) {

            document.getElementById("NavBar").style.marginTop = "25px";
            document.getElementById("lockproofbar").style.marginTop = "25px";
            document.getElementById("logo-container").style.marginTop = "-230px";
           // document.getElementById("logo-container").style.display = "none";

        } else {

            document.getElementById("NavBar").style.marginTop = "150px";
            document.getElementById("lockproofbar").style.marginTop = "150px";
            document.getElementById("logo-container").style.marginTop = "0";
           // document.getElementById("logo-container").style.display = "flex";
        }

    } else if (y.matches) {

        if (document.body.scrollTop > 25 || document.documentElement.scrollTop > 25) {

            document.getElementById("NavBar").style.marginTop = "0px";
            document.getElementById("lockproofbar").style.marginTop = "0px";
            document.getElementById("logo-container").style.marginTop = "-115px";
           // document.getElementById("logo-container").style.display = "none";

        } else {

            document.getElementById("NavBar").style.marginTop = "90px";
            document.getElementById("lockproofbar").style.marginTop = "90px";
            document.getElementById("logo-container").style.marginTop = "0";
            //document.getElementById("logo-container").style.display = "flex";

        }
    }

}