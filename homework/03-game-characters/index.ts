// Task 3: game-characters
// Children use protected data of the parent.
//
// - Character has a public name, a protected health = 100 and a protected power = 10.
// - attack(other) calls other.hit(this.power). hit(damage) takes damage from health. The getter hp returns health.
// - Warrior has power 20. Its hit takes only half of the damage.
// - Mage has power 30.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// 85
// 80

// Write the classes Character, Warrior and Mage here.
class Character{
    constructor(public name:string, protected health : number = 100, protected power: number = 10){}

    attack(other:Character){
        other.hit(this.power);

    }
    hit(damage:number){
        this.health -=damage;
    }
    get hp(){
        return this.health
    }
}
class Warrior extends Character{
    constructor(name:string){
        super(name,100,20)
    }
    override hit(damage: number): void {
        this.health-= damage /2
    }
}
class Mage extends Character{
    constructor(name:string){
        super(name,100,30)
    }
}
const warrior = new Warrior("Bor");
const mage = new Mage("Lia");

mage.attack(warrior);
warrior.attack(mage);

console.log(warrior.hp);
console.log(mage.hp);
