interface iATM {
    withdraw(quantity: number): string;
}

export default class ATM implements iATM {

    withdraw(quantity: number): string {
        return `${quantity} coin of ${quantity}.`;
    }
}
