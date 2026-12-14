import { describe, expect, it } from 'vitest';
import ATM  from './atm';

describe('atm', () => {

    it('should return true', ()=> {
        expect(1+1).toBe(2)
    });

    it('should return "1 coin" when withdraw 1', ()=> {
        const atm = new ATM();
        expect(atm.withdraw(1)).toBe('1 coin of 1.');
    });

   it('should return "3 coin" when withdraw 3', ()=> {
        const atm = new ATM();
        expect(atm.withdraw(3)).toBe('1 coin of 2. 1 coin of 1.');
    });


});
