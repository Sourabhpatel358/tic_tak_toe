//destructing

// const obj ={a:1,b:2};
// this is equal of doing 
// const{a,b}=Obj;

// let a,b,rest;
// [a,b]=[10,20];
// console.log(a);
// console.log(b);
// [a,b,...rest]=[10,20,30,40,50]
// console.log(rest);

// function createUser(user){
//     const discordName="@"+name;
//     return {name,discordName};
// }

// const arr=[1,2,3];
// const[a,b,c]=arr;
// console.log(a);

// const o={p:42,q:true};
// const {p:foo,q:bar}=o;

// console.log(foo);

// const user={
//     id:42,
//     userName:"sourabh",
//     fullName:{
//         firstName: "sourabh",
//         lastName:"Patel",
//     },
// };

// function userId({userName}){
//     return userName;
// }
// console.log(userId(user));
function createUser(name) {
  const discordName = "@" + name;

  let reputation = 0;
  const getReputation = () => reputation;
  const giveReputation = () => { reputation++; };

  return { name, discordName, getReputation, giveReputation };
}

const josh = createUser("josh");
josh.giveReputation();
josh.giveReputation();

console.log({
    discordName:josh.discordName,
    reputation:josh.getReputation()
});
function createPlayer(name, level) {
  const { getReputation, giveReputation } = createUser(name);

  const increaseLevel = () => { level++; };
  return { name, getReputation, giveReputation, increaseLevel };
}
createPlayer("josh",10);