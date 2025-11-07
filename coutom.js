
const board = document.querySelector(".board");

for (let i = 0; i < 9; i++) {
  let cell = document.createElement("div");
  cell.classList.add("cell");
  cell.dataset.index = i;
  board.appendChild(cell);
}
let currentPlayer = 'X'
const cells = document.querySelectorAll('.cell')
cells.forEach(cell =>{
    cell.addEventListener('click',()=>{
        if(cell.textContent !== ''){
            return;
        }
        cell.textContent = currentPlayer
        currentPlayer = currentPlayer == 'X'? 'O':'X'; 
    })
})
function checkWinner() {
    const winningCombination = [
        [0,1,2],
        [3,4,5],
        [6,7,8],
        [0,3,6],
        [1,4,7],
        [2,5,8],
        [0,4,8],
        [2,4,6]
    ]
  for (let combo of winningCombination) {
    const [a, b, c] = combo;
 
    if (
      cells[a].textContent &&
      cells[a].textContent === cells[b].textContent &&
      cells[a].textContent === cells[c].textContent
    ) {
      cells.forEach(cell => cell.textContent = '');
      currentPlayer = 'X';
      alert(`${cells[a].textContent} is the winner! 🎉`);
      return true;
       
}
    
    
  }
  return false; // no winner yet
 

}


cells.forEach(con =>{
    con.addEventListener('click',checkWinner)
})