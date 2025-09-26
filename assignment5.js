const prompt = (`prompt-sync`);

let people = [`Greg`, `Mary`, `Devon`, `James`];
for(let i = 0; i < people.length; i++){
    console.log(people[i])
}

people.shift();
console.log(people)

people.pop()
console.log(people)

people.unshift(`Matt`)
console.log(people)

people.push(`Collin`)
console.log(people)

let copy = people.slice(2,4)
console.log(copy)

let maryIndex = people.indexOf(`Mary`)
console.log(maryIndex)

let fooIndex = people.indexOf(`Foo`)
console.log(fooIndex)

people.splice(2,2)
people.splice(0,1)
people.push(`Elizabeth`, `Artie`, `James`)
people.unshift(`Greg`)
console.log(people)

let withBob = people.concat(`Bob`)
console.log(withBob)
