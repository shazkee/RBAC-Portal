// Basic front-end page guard for classroom demonstration only.
const requiredRole=location.pathname.split("/").pop().replace(".html","");
const signedInRole=sessionStorage.getItem("rbacRole");
const username=sessionStorage.getItem("rbacUsername");
if(!signedInRole||signedInRole!==requiredRole){
  window.location.replace("index.html");
}else{
  const displayName={admin:"Alex Morgan",staff:"Jordan Lee",user:"Taylor Smith"}[signedInRole];
  document.getElementById("sideName").textContent=displayName;
  document.getElementById("topName").textContent=displayName;
  document.getElementById("welcomeName").textContent="Welcome back, "+displayName.split(" ")[0]+" 👋";
  document.getElementById("avatar").textContent=displayName.charAt(0);
}
document.getElementById("logoutBtn").addEventListener("click",()=>{
  sessionStorage.removeItem("rbacRole");
  sessionStorage.removeItem("rbacUsername");
  window.location.href="index.html";
});