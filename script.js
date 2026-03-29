// Elementlarni tanlab olamiz
const input = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const list = document.getElementById('todoList');

// Tugma bosilganda ishlaydigan funksiya
addBtn.addEventListener('click', () => {
    const task = input.value;

    if (task === '') {
        alert("Iltimos, vazifa kiriting!");
        return;
    }

    // Yangi 'li' elementi yaratish
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${task}</span>
        <span class="delete-btn">X</span>
    `;

    // O'chirish tugmasiga funksiya biriktirish
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
    });

    // Ro'yxatga qo'shish va inputni tozalash
    list.appendChild(li);
    input.value = '';
});