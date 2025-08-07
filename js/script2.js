// ローディング画面
const loading=document.querySelector('#loading');
window.addEventListener('load',()=>{
  loading.classList.add('loaded');
  console.log('ロード完了')
})
//メニュー
const menu=document.getElementById('menu')
const MenuList=[
  {
    name:'ポップコーンLサイズ',
    img:'popcorn-L.png',
    price:700,
  },
  {
    name:'ポップコーンMサイズ',
    img:'popcorn-M.png',
    price:500,
  },
  {
    name:'フライドポテト',
    img:'french-fries.png',
    price:400,
  },
  {
    name:'チキンナゲット',
    img:'chicken-nuggets.png',
    price:350,
  },
  {
    name:'ドリンクL(コーラ、ウーロン茶、カルピス)',
    img:'drink-L.png',
    price:400,
  },
  {
    name:'ドリンクS',
    img:'drink-S.png',
    price:350,
  },
]
for(let i=0;i<MenuList.length;i++){
  const{name,img,price}=MenuList[i];
  const content=`<div><img src="img/${img}" alt="画像が表示されます"><h2>${name}</h2><p>${price}円</p></div>`;
  menu.insertAdjacentHTML('beforeend',content);
  console.log(MenuList[i].name);
}
