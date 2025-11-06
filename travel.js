
function updatetime() {
    let now = new Date();
    document.getElementById("Jakarta").innerText = 
        now.toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta"});
}
updatetime();
setInterval(updatetime, 1000);
