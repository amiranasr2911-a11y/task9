function showForm() {
  document.getElementById("addContactForm").classList.remove("d-none");
  document.getElementById("pagebody").classList.add("blurred");
}

function hideForm() {
  document.getElementById("addContactForm").classList.add("d-none");
  document.getElementById("pagebody").classList.remove("blurred");
}

var nameInput = document.getElementById("name");
var phoneInput = document.getElementById("phone");
var emailInput = document.getElementById("email");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var isFavorite = document.getElementById("isFavorite");
var isEmergency = document.getElementById("isEmergency");

var favoriteCheck = document.getElementById("favorite");
var emergencyCheck = document.getElementById("emergency");

var listDiv = document.getElementById("contactsList");
var totalCount = document.getElementById("totalCount");
var favoriteCount = document.getElementById("favoriteCount");
var emergencyCount = document.getElementById("emergencyCount");
var contactsContainer = document.getElementById("contactsContainer");
var faviconList = document.getElementById("faviconList");
var emergencyList = document.getElementById("emergencyList");
var totalNumCount=document.getElementById("totalNumCount")

var favoritesPanel = document.getElementById("favoritesPanel");
var emergencyPanel = document.getElementById("emergencyPanel");
var rowData = document.getElementById("rowData");

var allContacts = [];
if (localStorage.getItem("allData")) {
  allContacts = JSON.parse(localStorage.getItem("allData"));
}
showData();
function addContactForm() {
  var newContact = {
    name: nameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,
    favorite: favoriteCheck.checked,
    emergency: emergencyCheck.checked,
  };
  allContacts.push(newContact);

  function clear() {
    nameInput.value = "";
    phoneInput.value = "";
    emailInput.value = "";
    addressInput.value = "";
    groupInput.value = "";
    notesInput.value = "";
    favoriteCheck.checked = false;
    emergencyCheck.checked = false;
  }
  clear();
  function hideForm() {
    document.getElementById("addContactForm").classList.add("d-none");
    document.getElementById("pagebody").classList.remove("blurred");
  }
  hideForm();

  Swal.fire({
    title: "added",
    icon: "success",
    draggable: true,
  });
  showData();
  localStorage.setItem("allData", JSON.stringify(allContacts));
}

function showData() {
  contactsContainer.innerHTML = "";


if (allContacts.length === 0) {
  contactsContainer.innerHTML = `<div class="text-center py-5">
      <span class="book"> 
        <i class="fa-solid fa-address-book fa-xl"></i>
      </span>
      <h4 class="no">No contacts found</h4>
      <p class="click">Click "Add Contact" to get started</p>
    </div>`;

  faviconList.innerHTML = `<p class="text-center text-muted click">No favorites yet</p>`;
  emergencyList.innerHTML = `<p class="text-center text-muted click">No emergency contacts</p>`;

  totalCount.innerHTML = 0;
  totalNumCount.innerHTML=0;
  favoriteCount.innerHTML = 0;
  emergencyCount.innerHTML = 0;

  rowData.innerHTML = ""; 
  return;
}

  
  var box = ``;

  var favoriteBox = "";
  var emergencyBox = "";

  var favSum = 0;
  var emergencySum = 0;

  for (var i = 0; i < allContacts.length; i++) {
    if (allContacts[i].favorite) {
      favSum++;
      favoriteBox += `<div class="d-flex p-2 bg-light-subtle justify-content-between w-100 align-items-center">
        <div class="d-flex align-items-center justify-content-start">
          <p class="text-center img-card me-3">${allContacts[i].name
            .charAt(0)
            .toUpperCase()}</p>
         <div>
           <p class="name lh-1">${allContacts[i].name}</p>
            <p class="lh-1">${allContacts[i].phone}</p>
         </div>
        </div>

        <div>
         <span class="number me-2"><i class="fa-solid fa-phone"></i></span>

        </div>

      </div>`;
    }

    if (allContacts[i].emergency) {
      emergencySum++;
      emergencyBox += `<div class="d-flex p-2 bg-light-subtle justify-content-between w-100 align-items-center">
        <div class="d-flex align-items-center justify-content-start">
          <p class="text-center img-card me-3">${allContacts[i].name
            .charAt(0)
            .toUpperCase()}</p>
         <div>
           <p class="name lh-1">${allContacts[i].name}</p>
            <p class="lh-1">${allContacts[i].phone}</p>
         </div>
        </div>

        <div>
         <span class="numberemr me-2"><i class="fa-solid fa-phone"></i></span>

        </div>

      </div>`;
    }

    box += ` <div class=" col-sm-12 col-md-12 col-lg-6">
                    <div class="card bg-white p-2  mb-3 mt-2">
                      <div class="caption ">
                        <div class=" d-flex">
                        <div class="image position-relative rounded-2  p-2 me-3 ">
                          <p class="text-center img-card"> ${
    allContacts[i].name
      ? allContacts[i].name.charAt(0).toUpperCase()
      : ""
  }</p>
                          <span ><i  class="fa-solid fa-star   isFavorite ${
                            allContacts[i].favorite ? "star3" : "d-none"
                          } "></i></span>
                          <span><i class="fa-solid fa-heart-pulse  isEmergency ${
                            allContacts[i].emergency ? "heart2" : "d-none"
                          } "></i></span>
                        </div>
                        <div>
                       <p class="name">${allContacts[i].name}</p>
                       <div class="d-flex justify-content-center">
                        <span><i class="fa-solid fa-phone number"></i></span>
                      <p>${allContacts[i].phone}</p>
                       </div>
                      
                      </div>
                      </div>
                      </div>
                      <div class="d-flex mt-2">
                        <span><i class="fa-solid fa-envelope email"></i></span>
                        <p>${allContacts[i].email}</p>
                      </div>
                      <div class="d-flex">
                        <i class="fa-solid fa-location-dot location"></i>
                        <p>${allContacts[i].address}</p>
                      </div>
                     <div class="d-flex">
                       <p class="${
                         allContacts[i].group ? "group" : "d-none"
                       }" >${allContacts[i].group}</p>
                       ${
                         allContacts[i].emergency
                           ? ' <span class="Emergency"> <i class="fa-solid fa-heart-pulse "></i> Emergency</span>'
                           : ""
                       }

                     
                     </div>
                     <div class="icons d-flex justify-content-between align-items-center">
                       <div class="d-flex">
                         <span class="number me-2"><i class="fa-solid fa-phone"></i></span>
                        <span class="email"><i class="fa-solid fa-envelope"></i></span>
                       </div>
                       <div>
                        <button class="border-0 "><i class="fa-solid fa-star  ${
                          allContacts[i].favorite ? "bg-orang1" : ""
                        }"></i></button>
                        <button class="border-0 "><i class="fa-solid fa-heart-pulse  ${
                          allContacts[i].emergency ? "bg-red1" : ""
                        }"></i></button>
                        <button class="border-0 "><i class="fa-solid fa-pen edit" onclick="updateList(${i})"></i></button>
                        <button class="border-0 "><i class="fa-solid fa-trash trash" onclick="deleteItem(${i})"></i></button>
                       </div>
                      </div>
                      </div>
                      
                 </div>`;
  }
  rowData.innerHTML = box;
  faviconList.innerHTML = favoriteBox;
  emergencyList.innerHTML = emergencyBox;
  totalCount.innerHTML = allContacts.length;
  totalNumCount.innerHTML=allContacts.length;
  favoriteCount.innerHTML = favSum;
  emergencyCount.innerHTML = emergencySum;
}

function deleteItem(delet) {


  Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {


     allContacts.splice(delet, 1);
  showData();
localStorage.setItem("allData", JSON.stringify(allContacts));
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});

 
}
var btnUpdate=document.getElementById("updateForm")
var btnAdd=document.getElementById("contactForm")
var updateIndex=0
function updateList(index) {
  nameInput.value = allContacts[index].name;
  phoneInput.value = allContacts[index].phone;
  emailInput.value = allContacts[index].email;
  addressInput.value = allContacts[index].address;
  groupInput.value = allContacts[index].group;
  notesInput.value = allContacts[index].notes;

  favoriteCheck.checked = allContacts[index].favorite;
  emergencyCheck.checked = allContacts[index].emergency;
btnUpdate.classList.remove("d-none")
btnAdd.classList.add("d-none")
  showForm(); 
  updateIndex = index;
}

function updateItem(){
  var newContact = {
    name: nameInput.value,
    phone: phoneInput.value,
    email: emailInput.value,
    address: addressInput.value,
    group: groupInput.value,
    notes: notesInput.value,
    favorite: favoriteCheck.checked,
    emergency: emergencyCheck.checked,
  };
  allContacts.splice(updateIndex , 1 , newContact)
  showData();
  localStorage.setItem("allData", JSON.stringify(allContacts));

   hideForm() 
  

   Swal.fire({
    title: "Updated",
    icon: "success",
    draggable: true,
  });

  btnUpdate.classList.add("d-none")
btnAdd.classList.remove("d-none")
}
var inputSearch=document.getElementById("inputSearch")
function search(){
  var textSearch = inputSearch.value
  var box =""
  for(var i =0 ; i<allContacts.length ; i++){

    if(allContacts[i].name .toLowerCase() .includes(textSearch.toLowerCase()) ||
     allContacts[i].phone .toLowerCase() .includes(textSearch.toLowerCase())||
    allContacts[i].email .toLowerCase() .includes(textSearch.toLowerCase())){
       box+= ` <div class=" col-sm-12 col-md-12 col-lg-6">
                    <div class="card bg-white p-2  mb-3 mt-2">
                      <div class="caption ">
                        <div class=" d-flex">
                        <div class="image position-relative rounded-2  p-2 me-3 ">
                          <p class="text-center img-card"> ${
    allContacts[i].name
      ? allContacts[i].name.charAt(0).toUpperCase()
      : ""
  }</p>
                          <span ><i  class="fa-solid fa-star   isFavorite ${
                            allContacts[i].favorite ? "star3" : "d-none"
                          } "></i></span>
                          <span><i class="fa-solid fa-heart-pulse  isEmergency ${
                            allContacts[i].emergency ? "heart2" : "d-none"
                          } "></i></span>
                        </div>
                        <div>
                       <p class="name">${allContacts[i].name}</p>
                       <div class="d-flex justify-content-center">
                        <span><i class="fa-solid fa-phone number"></i></span>
                      <p>${allContacts[i].phone}</p>
                       </div>
                      
                      </div>
                      </div>
                      </div>
                      <div class="d-flex mt-2">
                        <span><i class="fa-solid fa-envelope email"></i></span>
                        <p>${allContacts[i].email}</p>
                      </div>
                      <div class="d-flex">
                        <i class="fa-solid fa-location-dot location"></i>
                        <p>${allContacts[i].address}</p>
                      </div>
                     <div class="d-flex">
                       <p class="${
                         allContacts[i].group ? "group" : "d-none"
                       }" >${allContacts[i].group}</p>
                       ${
                         allContacts[i].emergency
                           ? ' <span class="Emergency"> <i class="fa-solid fa-heart-pulse "></i> Emergency</span>'
                           : ""
                       }

                     
                     </div>
                     <div class="icons d-flex justify-content-between align-items-center">
                       <div class="d-flex">
                         <span class="number me-2"><i class="fa-solid fa-phone"></i></span>
                        <span class="email"><i class="fa-solid fa-envelope"></i></span>
                       </div>
                       <div>
                        <button class="border-0 "><i class="fa-solid fa-star  ${
                          allContacts[i].favorite ? "bg-orang1" : ""
                        }"></i></button>
                        <button class="border-0 "><i class="fa-solid fa-heart-pulse  ${
                          allContacts[i].emergency ? "bg-red1" : ""
                        }"></i></button>
                        <button class="border-0 "><i class="fa-solid fa-pen edit" onclick="updateList(${i})"></i></button>
                        <button class="border-0 "><i class="fa-solid fa-trash trash" onclick="deleteItem(${i})"></i></button>
                       </div>
                      </div>
                      </div>
                      
                 </div>`;

    }
   

  }
  rowData.innerHTML=box
}

