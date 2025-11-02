function putDown() {
    const title = document.getElementById("title").value.trim();
    const input = document.getElementById("inputs").value.trim();



    if (inputs === "" || title === "")

        return;


    const list = document.getElementById("listeniner");




    list.innerHTML += `<li onclick= "this.remove()">${inputs.value}</li>`;

    input.value = ""



}