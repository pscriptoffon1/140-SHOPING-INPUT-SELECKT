const menu = [
    {
        Name: 'One',
        Color: 'red',
        category: 't-shirt',
        photo: 'as'
    },
    {
        Name: 'Two',
        Color: 'green',
        photo: 'as',
        category: 'shorts'
    },
    {
        Name: 'Three',
        Color: 'yellow',
        photo: 'as',
        category: 'shirt'
    },
    {
        Name: 'Four',
        Color: 'black',
        photo: 'as',
        category: 'pants'
    },
    {
        Name: 'Five',
        Color: 'red',
        photo: 'as',
        category: 'jacket'
    },
];

const content = document.getElementById('content');

function showPeoples() {
    let menusHtml = '';
    for (let i = 0; i < menu.length; i++) {
        menusHtml += `
  <div class="card" style="width: 18rem;">
     <img src="${menu[i].photo}" class="card-img-top">
     <div class="card-body">
      <h5 class="card-title">${menu[i].Name}</h5>
       <p class="card-text">${menu[i].category}</p>
       <p class="card-text">${menu[i].Color}</p>
      <a href="#" class="btn btn-primary">Go somewhere</a>
   </div>
  </div>
`;
    }
    content.innerHTML = menusHtml;
}
showPeoples();

let currentCategory = 'all';
let currentColor = 'all';

function f6() {
    const sel1 = document.getElementById('sel1');
    currentCategory = sel1.value;
    searchPerson();
}

function f5() {
    const sel2 = document.getElementById('sel2');
    currentColor = sel2.value;
    searchPerson();
}

function searchPerson() {
    const searchText = document.getElementById('name').value.toLowerCase();

    const filtered = menu.filter(item =>
        (currentCategory === 'all' || item.category === currentCategory) &&
        (currentColor === 'all' || item.Color.toLowerCase() === currentColor.toLowerCase()) &&
        (item.Name.toLowerCase().includes(searchText))
    );

    let menusHtml = '';
    for (let i = 0; i < filtered.length; i++) {
        menusHtml += `
<div class="card" style="width: 18rem;">
  <img src="${filtered[i].photo}" class="card-img-top">
  <div class="card-body">
    <h5 class="card-title">${filtered[i].Name}</h5>
    <p class="card-text">${filtered[i].category}</p>
    <p class="card-text">${filtered[i].Color}</p>
    <a href="#" class="btn btn-primary">Go somewhere</a>
  </div>
</div>`;
    }

    content.innerHTML = menusHtml;
}

