function func(){

    let a = Math.random();

    if ( a<0.5 ){

        document.getElementById("ans").innerHTML = "Its a Head!";
    } else {

        document.getElementById("ans").innerHTML = "Its a Tail!";
    }
};


function side() {

    let a = document.getElementById("sides").value; 

    if (a=="2" || a =="two"){


        alert ("Its Correct!") ;
    }  else  {
        alert("Its Wrong!");
    }
};