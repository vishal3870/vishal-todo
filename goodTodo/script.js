function addData() {
    let addInput = document.getElementById('addInput').value;
    let ul = document.getElementById('addlist');

    if (addInput !== "") {

        var li = document.createElement('li')
        li.style.display = "flex";
        //   li.style.marginTop = "10px";
        li.style.width = "400px";
        li.style.marginLeft = "10px";
        li.style.borderRadius = "20px";
        li.style.backgroundColor = "rgb(244, 218, 218)"
        li.style.marginTop = "5px";


        var Ospan = document.createElement('div');
        Ospan.style.height = "15px";
        Ospan.style.width = "15px";
        Ospan.style.borderRadius = "50%";
        Ospan.style.border = "1px solid grey";
        //    Ospan.style.backgroundColor = "red";
        Ospan.style.display = "inline-block";
        Ospan.style.marginTop = "24px";
        Ospan.style.marginLeft = "8px"

        if (Ospan) {

            var pra = document.createElement('p');
            pra.textContent = addInput;

            pra.style.marginLeft = "10px";
            pra.style.fontSize = "20px"

            li.appendChild(Ospan);
            li.appendChild(pra)
            ul.appendChild(li);

            Ospan.addEventListener("click", function () {
                if (pra.style.textDecoration === "line-through") {
                    Ospan.style.backgroundColor = "";
                    pra.style.textDecoration = "none";
                } else {
                    Ospan.style.backgroundColor = "red";
                    pra.style.textDecoration = "line-through";
                }

            })

            var dotDiv = document.createElement('span');
            dotDiv.textContent = "⋮";
            dotDiv.style.marginTop = "15px"
            dotDiv.style.marginLeft = "auto";
            dotDiv.style.marginRight = "17px";
            dotDiv.style.fontSize = "27px";
            // dotDiv.style.backgroundColor = "red";
            dotDiv.style.cursor = "pointer";

            li.appendChild(dotDiv)

            // /////

            var n = 0;

            // //////////////////////////////////



            dotDiv.addEventListener('click', function () {


                // if (li.querySelector('.EditReapeat') || li.querySelector('.DeletReapeat')) {
                //     return;
                // }

                let existing = li.querySelector('.EditReapeat');

                if (existing) {
                    existing.remove(); // Remove if already present
                    return;
                }

                var EDdiv = document.createElement('span')
                var edit = document.createElement('button');
                edit.textContent = "Edit";
                edit.style.marginLeft = "8px"
                edit.className = "EditReapeat";
                edit.style.marginTop = ""


                var de = document.createElement('button');
                de.textContent = "Delete";
                de.className = "DeletReapeat"
                de.style.marginLeft = "5px";


                EDdiv.appendChild(edit);
                EDdiv.appendChild(de);

                dotDiv.appendChild(EDdiv);


                // 


                edit.addEventListener('click', function () {
                    pra.textContent = "";

                    // dotDiv.style.display = "none";
                    EDdiv.style.display = "none";

                    var editInput = document.createElement('input');
                    editInput.value = addInput;

                    var save = document.createElement('button');
                    save.textContent = "Save";


                    pra.appendChild(editInput);
                    pra.appendChild(save);

                    save.addEventListener('click', function () {
                        pra.textContent = editInput.value;

                        EDdiv.remove()


                    })

                })

                de.addEventListener('click', function () {
                    li.remove();
                })

                setTimeout(() => {
                    EDdiv.style.display = "none"
                }, 2000)

            })

            document.getElementById('addInput').value = "";

            /////////////////////////////////////////////////////////////


        } else {
            alert("Internel Error");
        }



    } else {
        alert("please fill something")
    }
}

function handleEnter(event) {
    if (event.key === "Enter") {
        addData();
    }
}


function find() {
    var addInput = document.getElementById('searchInp').value.toLowerCase();
    var ul = document.getElementById('addlist');
    var li = ul.getElementsByTagName('li');

    if (addInput !== "") {
        for (var i = 0; i < li.length; i++) {
            var itemText = li[i].textContent.toLowerCase();

            if (itemText.includes(addInput)) {
                li[i].style.display = "flex";  // keep layout   
            } else {
                li[i].style.display = "none";
            }
        }
    } else {
       
        for (var i = 0; i < li.length; i++) {
            li[i].style.display = "flex";
        }
    }
}







function reset() {
    var ul = document.getElementById('addlist');
    var li = ul.getElementsByTagName('li');

    for (var i = 0; i < li.length; i++) {
        li[i].style.display = "flex";
    }

    document.getElementById('searchInp').value = "";
}
