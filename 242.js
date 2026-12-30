var isAnagram = function(s, t) {
    const cleanS = s.replaceAll(" ", "").toLowerCase()
     const cleanT = t.replaceAll(" ", "").toLowerCase()
     const arrS = cleanS.split("")
     const arrT = cleanT.split("")
     let freq = {}
     if(arrS.length !== arrT.length) {
	return false
     } else {
	for(let i=0; i<arrS.length; i++){
	   if(Object.hasOwn(freq, arrS[i])) {
              freq[arrS[i]] += 1
	   } else {
	      freq[arrS[i]] = 1
	   }
     	}
	for(let i=0; i<arrT.length; i++){
	   if(Object.hasOwn(freq, arrT[i])) {
              freq[arrT[i]] -= 1
	      if(freq[arrT[i]] < 0){
	         return false
	      }
	   } else {
	      return false
	   }
     	}
	return true
    }
};