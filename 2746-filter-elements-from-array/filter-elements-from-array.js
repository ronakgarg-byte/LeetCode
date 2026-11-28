/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var filter = function(arr, fn) {
    let returnedArray=[];
    arr.forEach((num,i)=>{
        if(fn(num, i)){
           returnedArray.push(num);
        }
        
    });
    return returnedArray;
    
};