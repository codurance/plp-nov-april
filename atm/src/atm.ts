interface iATM {
    withdraw(quantity: number): string;
}

export default class ATM implements iATM {

    withdraw(quantity: number): string {
        let availableCoins = [2, 1];
        let output = "";
        for(let i=0; i<availableCoins.length; i++){
            if(availableCoins[i] <= quantity){
                let nextCoinValue = parseInt(quantity/availableCoins[i]);
                quantity -= (nextCoinValue*availableCoins[i]);
                output += nextCoinValue+' coin of '+availableCoins[i]+'. ';
            }
        }
        return output.slice(0,-1);
    }
}
