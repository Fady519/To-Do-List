
var userInput = document.getElementById('userInput');
var searchInput = document.getElementById('searchInput');
var submitBtn = document.getElementById('submitBtn');
var homeContent = document.getElementById('homeContent');


var allList = [];

if(localStorage.getItem('todolist') != null)
{
    allList = JSON.parse(localStorage.getItem('todolist'));
    displayList(); //  عشان يعرض اللي متخزن بعد الريفريش
}


// Function to add
function addItem()
{

      // تأكد إن المستخدم كتب حاجة
    if (userInput.value.trim() === "") {
        alert("Please enter a task before submitting!");
        return; // يخرج من الدالة لو فاضي
    }

    let list = {
        name: userInput.value,

    }

    allList.push(list);
    clearInputes();
    displayList();

    localStorage.setItem('todolist', JSON.stringify(allList));  // Store Data
}


// Function To Display
function displayList()
{
    var box = '';
    for(var i = 0 ; i < allList.length ; i++)
    {
        box += `
            <div class="home-item mb-2 p-3 rounded-3 text-dark mx-auto w-25 bg-white d-flex justify-content-between align-content-center">
                <p class="mb-0" id="x">${allList[i].name}</p>
                <i class="fa-sharp fa-solid fa-trash" onclick="deleteItem(${i})"></i>
            </div> 
        `
    }
    homeContent.innerHTML = box;
}


// Function To Clear Inputes
function clearInputes()
{
    userInput.value = '';

}


// Function To Delete
function deleteItem(item)
{
    allList.splice(item, 1);
   
    localStorage.setItem('todolist', JSON.stringify(allList)); // Delete Data From LocalStorage.
    displayList();
}


// Function To Search
function searchItem(){
    const searchText = searchInput.value;
    var box = '';
    for(var i = 0 ; i < allList.length ; i++)
    {
        if(allList[i].name.toLowerCase().includes(searchText.toLowerCase()))
        { 
         box += `
            <div class="home-item mb-2 p-3 rounded-3 text-dark mx-auto w-25 bg-white d-flex justify-content-between align-content-center">
                <p class="mb-0" id="x">${allList[i].name}</p>
                <i class="fa-sharp fa-solid fa-trash" onclick="deleteItem(${i})"></i>
            </div> 
        `
        }
    }
    homeContent.innerHTML = box;
}


// AddEventListener
submitBtn.addEventListener('click' , function(e){
        e.preventDefault();
        addItem();

    }
)


// === Theme Toggle ===
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', function () {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    themeToggle.textContent = '☀️ Light Mode';
  } else {
    themeToggle.textContent = '🌙 Dark Mode';
  }
});

