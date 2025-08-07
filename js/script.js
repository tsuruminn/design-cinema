// ローディング画面
const loading=document.querySelector('#loading');
window.addEventListener('load',()=>{
  loading.classList.add('loaded');
  console.log('ロード完了')
})

// クリックで店舗情報表示
const img = document.querySelector('#img');
const infoTable = document.querySelector('#infoTable');

img.addEventListener('click', () => {
  infoTable.classList.toggle('hidden');//クラスhiddenの付け外しでon・offできる(自分の知ったことを書き残している)
  const current=img.getAttribute('src');//相対パスで取得するので、トグルを回しても不具合が起こらなくなる
  if (current=='img/Group 4.png') {//画像がGroup 4.pngかを判別できる
    img.src = 'img/Group 3.png';
  } else {
    img.src = 'img/Group 4.png';
  }
});
// 公開予定の映画情報

const lists=[
  {
    name:'鬼殺しの剣',
    img:'katana.png',
    date:'7月18日',
  },
  {
     name:'探偵の秘密',
    img:'tie.png',
    date:'9月12日',
  },
  {
    name:'ダンクシュート',
    img:'basketball.png',
    date:'10月13日',
  }
]

for(let i=0;i<lists.length;i++){
  const{name,img,date}=lists[i];
  const content=`<div><img src="img/${img}" alt="映画"><h2>${name}<p>${date}上映開始</h2></p></div>`;
  information.insertAdjacentHTML('beforeend',content);
  console.log(lists[i].name);
}

