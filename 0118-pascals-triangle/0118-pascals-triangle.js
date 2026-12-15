/**
 * @param {number} numRows
 * @return {number[][]}
 */
var generate = function(numRows) {
    let triangle = [];
    if(numRows===0){
        return [];
    }
    let f_row = [1];
    triangle.push(f_row);
    if(numRows === 1){
        return triangle;
    }
    for(let i=1 ; i<numRows; i++){
        let prev = triangle[i-1];
        let row = [];
        row.push(1);
        for(let j=1; j<i; j++){
            let sum = prev[j-1]+prev[j];
            row.push(sum);
        }
        row.push(1);
        triangle.push(row);
    }
    return triangle;


};