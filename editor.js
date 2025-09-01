console.log("work");
let html = document.querySelector("#h");
let css = document.querySelector("#c");
let out = document.querySelector("#output");
function render(){
    let result=html.value;
    result+="<style>";
    result+=css.value;
    result+="<style>";
    out.innerHTML=result;
}
html.addEventListener("input",render);
css.addEventListener("input",render);