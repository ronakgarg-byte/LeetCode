/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var map = function(arr, fn) {
    const returnedArray = [];
    
    // for (let i = 0; i < arr.length; i++) {
    //     returnedArray.push(fn(arr[i], i));
    // }
   
    arr.forEach((element, i) => { // Yahan (element, i) pass karein
        returnedArray.push(fn(element, i)); // Result ko push karein
    });

    return returnedArray;
};