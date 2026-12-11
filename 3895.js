var countDigitOccurrences = function(nums, digit) {
    let x = 0
    nums.forEach((e) => {
        let dig = e.toString()
        for(i=0; i<dig.length; i++){
            if(dig[i] === digit.toString()){
                x++
            }
        }
    })

    return x
};