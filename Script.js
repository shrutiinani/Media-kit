const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
const themeBtn = document.getElementById('themeBtn');
const copyBtn = document.getElementById('copyBtn');
const email = document.getElementById('email');

// Mobile menu toggle
menuBtn?.addEventListener('click', () => {
  nav.classList.toggle('show');
});

// Theme toggle
themeBtn?.addEventListener('click', () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
});

// Copy email
copyBtn?.addEventListener('click', async () => {
  try{
    await navigator.clipboard.writeText(email.textContent.trim());
    copyBtn.textContent = 'Copied!';
    setTimeout(()=>copyBtn.textContent='Copy Email', 1200);
  }catch(e){
    alert('Copy not available. Please select and copy manually.');
  }
});
