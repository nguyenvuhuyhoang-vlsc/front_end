const btnChangeBg = document.getElementById('btn-change-bg');

const bgColors = [
  '#0d0f17',
  '#1a102f',
  '#051c2c',
  '#1f1105',
  '#0f2015',
  '#260a18'
];

btnChangeBg.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * bgColors.length);
  document.body.style.backgroundColor = bgColors[randomIndex];
});

const textInput = document.getElementById('text-input');
const charCountDisplay = document.getElementById('char-count');
const wordCountDisplay = document.getElementById('word-count');

textInput.addEventListener('input', () => {
  const text = textInput.value;
  
  charCountDisplay.textContent = text.length;

  const trimmedText = text.trim();
  if (trimmedText === '') {
    wordCountDisplay.textContent = 0;
  } else {
    // Tách chuỗi bởi một hoặc nhiều khoảng trắng
    const words = trimmedText.split(/\s+/);
    wordCountDisplay.textContent = words.length;
  }
});

const pwdInput = document.getElementById('pwd-input');
const btnCheckPwd = document.getElementById('btn-check-pwd');
const pwdResult = document.getElementById('pwd-result');

btnCheckPwd.addEventListener('click', () => {
  const pwd = pwdInput.value;

  const minLength = pwd.length >= 8;
  const hasUpper = /[A-Z]/.test(pwd);
  const hasLower = /[a-z]/.test(pwd);
  const hasNumber = /[0-9]/.test(pwd);

  if (!pwd) {
    pwdResult.className = 'result-box error';
    pwdResult.textContent = 'Vui lòng nhập mật khẩu!';
    return;
  }

  if (minLength && hasUpper && hasLower && hasNumber) {
    pwdResult.className = 'result-box success';
    pwdResult.textContent = '✓ Mật khẩu mạnh và hợp lệ!';
  } else {
    pwdResult.className = 'result-box error';
    pwdResult.textContent = '✗ Mật khẩu chưa đủ điều kiện (Cần ≥8 ký tự, gồm chữ hoa, chữ thường và số).';
  }
});