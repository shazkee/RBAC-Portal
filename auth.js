// Demo-only front-end login. Real systems must verify credentials on a backend.
const accounts = [
  {username:"admin",password:"admin123",role:"admin"},
  {username:"staff",password:"staff123",role:"staff"},
  {username:"user",password:"user123",role:"user"}
];
document.getElementById("loginForm").addEventListener("submit",function(e){
  e.preventDefault();
  const username=document.getElementById("username").value.trim();
  const password=document.getElementById("password").value;
  const account=accounts.find(a=>a.username===username&&a.password===password);
  const error=document.getElementById("loginError");
  if(!account){error.textContent="Incorrect username or password. Please try again.";return;}
  error.textContent="";
  sessionStorage.setItem("rbacRole",account.role);
  sessionStorage.setItem("rbacUsername",account.username);
  // Redirect each role to its own separate HTML dashboard.
  window.location.href=account.role+".html";
});
document.getElementById("togglePassword").addEventListener("click",()=>{
  const p=document.getElementById("password");p.type=p.type==="password"?"text":"password";
});
document.getElementById("forgotLink").addEventListener("click",e=>{e.preventDefault();document.getElementById("extraMessage").textContent="Please contact your system administrator to reset your demo password.";});
document.getElementById("signupLink").addEventListener("click",e=>{e.preventDefault();document.getElementById("extraMessage").textContent="New account registration is not enabled in this demo.";});
["googleBtn","githubBtn"].forEach(id=>document.getElementById(id).addEventListener("click",()=>{document.getElementById("extraMessage").textContent="Social sign-in is a visual placeholder in this demo."; }));