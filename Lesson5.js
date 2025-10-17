function findPairDivisibleBy17(){
    let count = 0;
    for (i = 0; i <= 100; i++){
        for (j = i; j<= 100; j++){
            if ((i +j) % 17 === 0) {
                let sum = i+j;
                count ++;
                console.log(`(${i} , ${j} =  ${sum})`);
            }
        }
 
    }
    console.log(`Tổng cộng: ${count} cặp chia hết co 17`);
}
findPairDivisibleBy17();