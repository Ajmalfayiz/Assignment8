const inputBox = document.getElementById('inputbox');
const listContainer = document.getElementById('list-container');
const rowBox = document.getElementById('row-box');

// rowBox.addEventListener('submit',()=>{
//     if(inputBox.value===""){
//         document.getElementById('input-boxError').textContent="You must write something"
//     }
// })

function addTask() {
    if (inputBox.value.trim() === '') {
        document.getElementById('input-boxError').textContent = "Input text required"

    }
    else {
        document.getElementById('input-boxError').textContent = ""
        let li = document.createElement("li")
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li)
        let span = document.createElement('span');
        span.innerHTML = '\u00d7';
        li.appendChild(span)
    }
    inputBox.value = ''
}

listContainer.addEventListener('click', (e) => {
    if (e.target.tagName === 'LI') {
        e.target.classList.toggle('checked');
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
    }
}, false);