let items = ['pray' , 'study' , 'read', 'cook'];

function addItem(){
    let newItem = prompt('enter your item');
    items.push(newItem);
    console.table(items);
    showItems()
}

function showItems(){
    console.clear();
    console.table(items);
}

function removeLastItem(){
    items.pop();
    showItems();
}

function removeFirstItem(){
    items.shift();
    showItems();
}

function addNewItemStart(){
    let newItem = prompt('please enter item');
    items.unshift(newItem);
    showItems();
}

function removeItems(){
    let userIndex = prompt('please enter user index you want to delet');
    items.splice(userIndex,1);
    showItems();
}

function updateItems(){
    let userIndex = prompt('please enter index you edit');
    let newItem = prompt('please enter new item');
    items[userIndex] = newItem;
    showItems();
}