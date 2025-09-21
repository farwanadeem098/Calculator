
		let display=document.getElementById("display");
		function calculate(){
		try{
		display.value = eval(display.value);
		} 
		catch{
				display.value = "Error";
			}
		}
		// keyboard control//
		document.addEventListener("keydown",function(e){
		let key=e.key;
		if(!isNaN(key)||["+","-","*","/","."].includes(key)){
				display.value += key;
		}
		if(key==="Enter"){
				e.preventDefault();
				calculate();
		}
		if(key==="Backspace"){
				display.value = display.value.slice(0,-1);
		}
		if(key==="Escape"){
				display.value = "";
		}
		});
