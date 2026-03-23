const input = document.getElementById('input-todo');
const tombol  = document.getElementById('btn-tambah');
const list = document.getElementById('list-todo');


tombol.addEventListener('click', ()=>{
    let teks = input.value;
    if (teks === '') return

    const li = document.createElement('li');
    li.textContent = teks;

    const btnHapus = document.createElement('button');
    btnHapus.textContent = 'Hapus';
    
    btnHapus.addEventListener('click', ()=>{
        li.remove();
    })

    li.appendChild(btnHapus);
    list.appendChild(li);

    input.value = "";
    
})

