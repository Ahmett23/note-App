let noteArea = document.querySelector(".note-area");
let noteText = document.querySelector(".note-text");
let title = document.querySelector(".title");
let note = document.querySelector(".note");
let notes = document.querySelector("#notes");


showArea = () => {
    noteText.style.display = "block";
    noteArea.classList.add('note-now');
    title.setAttribute("placeholder", "Title");
    title.style = 'font-size: 20px'
}
const hidenoyeArea = () => {
    noteText.style.display = "none";
    noteArea.classList.remove('note-now');
}
const addNote = (t, n) => {
    notes.innerHTML += `
     <div class="note">
          <h3 class="title-text" id="title-text">${t}</h3>
          <p class="note-blog">
          ${n}
          </p>
          <i class="fa fa-trash"></i>
        </div>`;
        title.value = ''; noteText.value = '';
}



noteArea.addEventListener("click", showArea);
document.addEventListener("click",  (event) =>{
    let isClickInside = noteArea.contains(event.target);
    if (!isClickInside) {
        hidenoyeArea();
       
        if(title.value === '' && noteText.value === ''){
            return;
        } else{
             
    addNoteToLocalStorage([title.value, noteText.value]);
    addNote(title.value, noteText.value);
}

}} )


const addNoteToLocalStorage = (note) => {
    if (!note || note.length === 0) {
        return;
    }

    let oldNotes;

    if (localStorage.getItem("notes") === null) {
        oldNotes = [];
    } else {
        oldNotes = JSON.parse(localStorage.getItem("notes"));
    }

    oldNotes.push(note);
    localStorage.setItem("notes", JSON.stringify(oldNotes));
};

const deleteFromLocalStorage = (deletedNote) => {

    let oldNote;    
if (localStorage.getItem("notes") === null) {        
oldNote = [];    
} else {        
oldNote = JSON.parse(localStorage.getItem('notes'));
 
oldNote.map( (note,index) => {
    if(note[0] == deletedNote.children[0].textContent.trim() && note[1] == deletedNote.children[1].textContent.trim()){
        oldNote.splice(index, 1);
    }
    localStorage.setItem('notes',JSON.stringify(oldNote));
})

}}



const loadNotes = () => {
    let storedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    storedNotes.forEach(note => {
        addNote(note[0], note[1]); 
    });
};

window.onload = loadNotes;





document.addEventListener("mouseover", (event) => {
    if(event.target.classList.contains("note")) {
        event.target.querySelector("i").classList.add("show");
    
}})

document.addEventListener("mouseout", (event) => {
    if(event.target.classList.contains("note")) {
        event.target.querySelector("i").classList.remove("show");
    
}})
document.addEventListener("click", (event) => {
    if(event.target.classList.contains("fa-trash")) {
        event.target.parentElement.remove();
        deleteFromLocalStorage(event.target.parentElement);
    
}})
