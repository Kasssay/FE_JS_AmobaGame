/**
 *  
 */
let firstPlayer = true; 
let mapSize = 3;
let winnerName ="-";
fields = []; //pálya mezők


//Mezpk feltöltése null-al.
for(let index = 0 ; index < mapSize * mapSize; index++){
	fields.push(null);
}


/**
 * Konzolon az indexek megjelentiése 
 */

for(let squareIndex = 0; squareIndex < mapSize * mapSize ; squareIndex += mapSize){
	console.log(squareIndex + " " +  (squareIndex + 1)  + " " + (squareIndex +2));
	
	}


	

window.onload = function(){
	
	squares = document.getElementsByClassName("square");
	
	for(let index = 0; index < squares.length; index++){
		
		squares[index].onclick = function(){
			squareClickHandler(squares[index] , index);
			
			let winner = victoryExam();
			
			if(winner == "Tie"){
				winnerName = "A tie";
				
			}
			else if(winner == "O"){
				winnerName = "Player 1";
				
			}
			
			else if(winner =="X"){
				winnerName = "Player 2";
					
				}
			
		document.getElementById("winner").innerHTML = winnerName;		
		}
		
		
		
	}
}

/**
 * Kattintás kezelés 
 * 

 */
function squareClickHandler(actualSquare ,index) {
	

	/* 1. player */
	if(firstPlayer == true && !actualSquare.classList.contains("redX")  &&
	 	!actualSquare.classList.contains("blueO") ){
			
			actualSquare.classList.add("redX");
			firstPlayer = false;
			fields[index] = "X";
			
			let nextPlayer = document.getElementById("nextPlayer");
			nextPlayer.style.backgroundImage ="url('../static/Blue_O.png')";
			
		}
	
	/* 2. player */
	else if	(firstPlayer == false && !actualSquare.classList.contains("redX") &&
			 	!actualSquare.classList.contains("blueO") ){
					
					actualSquare.classList.add("blueO");
					firstPlayer = true;
					fields[index] = "O";
					
					let nextPlayer = document.getElementById("nextPlayer");
					nextPlayer.style.backgroundImage ="url('../static/Red_X.png')";
					
				}
	
				console.log(fields);
	}
	//győzelem figyelés
function victoryExam(){
	
	let winner = "none";
		
		//vizszintes vizsgálat
		for(let index = 0; index < mapSize* mapSize; index += mapSize){
			
			if(fields[index] == fields[index + 1]
				&&fields[index] == fields[index + 2]
				&&fields[index] != null){
						winner = fields[index];
						break;
					}
			
		}
	
		//függöleges vizsgálat
		for(let index = mapSize;/*3*/ index < mapSize + mapSize;/*6*/ index += 1){
					
					if(fields[index] == fields[index - mapSize] 
						&&fields[index] == fields[index + mapSize]
						&&fields[index] != null){
								winner = fields[index];
								break;
						}
		}
		
		//átló vizsgálat		
		
		let num = mapSize + 1;
		let num2 = mapSize-1;	
		
		if(fields[num] == fields[num - num]
			&&fields[num] == fields[num + num]
			&&fields[num] != null ){
			winner = fields[num];
		}
		
		
		
		else if(fields[num] == fields[num - num2] 
			&&fields[num] == fields[num + num2]
			&&fields[num] != null ){
					winner = fields[num];
				}	
		
		//döntetlen vizságlat
		
		
		if(winner == "none"){
			//ha még mindig nincs győztes
			let nullValue = false;
			for(let index = 0; index < mapSize * mapSize ; index++){
				if(fields[index] == null){
					nullValue = true;
				}
			}
			
			if(nullValue == false){
				winner = "Tie";
			}		
		}	
										
		
	return winner;
	
}
							
				
	

	
	
	
	
	
	