function imagePath(x,small=false){
  return 'images/'+(small?'thumb':'view')+'/'+exampleImages[x.id]+'.webp';
}
function art(x,small=false){
  if(!exampleImages[x.id])return '<span class="pending">이미지 준비 중</span>';
  return `<img class="example" alt="${x.title} AI 생성 예시" src="${imagePath(x,small)}" decoding="async" loading="${small?'lazy':'eager'}">`;
}
document.addEventListener('error', e=>{
  if(e.target.classList?.contains('example')){
    const el=document.createElement('span');
    el.className='pending'; el.textContent='이미지를 불러오지 못했습니다';
    e.target.replaceWith(el);
  }
},true);
