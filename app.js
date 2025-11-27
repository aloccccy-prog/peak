let close = document.getElementById('no')
let newbg = document.getElementById('yes')
let bg = document.getElementById('bg')

close.onclick = () => {
    window.location.href = 'https://yandex.ru/images/search?img_url=https%3A%2F%2Fst.twitreactor.com%2Fupload%2Fimages%2F2023%2F11%2FbvSufbrqdLJbNMAWKc9k_08_15e507abf0bcb970e4f0360befcfdc2e_image_original.jpg&lr=10309&pos=2&rpt=simage&text=%D0%BB%D1%8F%20%D1%82%D1%8B%20%D0%BA%D1%80%D0%B0%D1%81%D0%B0';
};

newbg.onclick = () => {
    bg.style.background = '#37ff00';

    setTimeout(() => {
        bg.style.background = '#020b18'
    },2000);
};