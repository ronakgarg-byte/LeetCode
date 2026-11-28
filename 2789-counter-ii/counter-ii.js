/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = function(init) {
     let current =init;
    function increment(){
        return ++current;
    }
    function reset(){
        current=init;
        return init;
    }
    function decrement(){
        return --current;
    }
    return {
        increment :increment,
        reset :reset,
        decrement :decrement
    };
    
};



 