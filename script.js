// Türkçe etiketler ve basit doğrulama
const yil = document.getElementById('yil');
if (yil) yil.textContent = new Date().getFullYear();

const form = document.getElementById('domainForm');
const input = document.getElementById('domainInput');
const result = document.getElementById('domainResult');

function isValidDomain(name){
  // Çok basit bir kontrol: en az bir nokta ve boşluk yok
  return /^(?!-)[A-Za-z0-9-]{1,63}(?<!-)\.[A-Za-z]{2,}$/.test((name||'').trim());
}

form?.addEventListener('submit', (e)=>{
  e.preventDefault();
  const v = (input?.value || '').trim();
  if(!v){
    result.textContent = 'Lütfen bir alan adı girin.';
    result.style.color = '#b91c1c';
    return;
  }
  if(!isValidDomain(v)){
    result.textContent = 'Geçersiz alan adı biçimi. Örnek: ornek.com';
    result.style.color = '#b91c1c';
    return;
  }
  // Gerçek sorgu yerine demo sonucu
  result.textContent = `${v} uygun görünüyor! Satın alma adımına geçebilirsiniz.`;
  result.style.color = '#0f766e';
});
