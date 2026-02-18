var element = document.getElementById("name");
var text = element.innerText;

var lastLetter = text[text.length - 1];
var rest = text.slice(0, text.length - 1);

element.innerHTML = rest + "<span style='color: rgb(186, 186, 8);'>" + lastLetter + "</span>";
