let val: string = '10';
let val1: number = 5;
let val2: boolean = true;
let val3: object = {};
let val4: null = null;
let val5: undefined = undefined;
let val6: string | number = 5;
val6 = 'safsa';

let arr: string[] = ['adsead', 'sdfsdf', '5'];
let arr1: (string | number)[] = [55, 'sdfas'];
let arr2: Array<string | boolean> = [true, 'sdfas'];

let tuple: [string, boolean, number] = ['sdfs', true, 5];

type StrType = string | string[];
let text: StrType = 'sdzfsd';
text = ['sdf', 'sdf', 'hrtythy'];

type User = {
    id: number
    name: string,
    age: number,
    alive?: boolean
}

type Prof = {
    skills: string[]
}

type Admin = User & Prof;

const vasya: Admin = {
    id: 15,
    name: 'Вася',
    age: 25,
    alive: true,
    skills: ['html', 'css', 'js']
}

interface IProduct {
    id: number,
    title: string,
    desc: string | string[],
    price: number
}

interface IBonus {
    discount: string,
    info: (val: boolean)=> void
}

interface ISale extends IBonus, IProduct {}

const apple: ISale = {
    discount: '20%',
    id: 45,
    title: 'Яблоко',
    desc: ['Голден', 'Звездочка'],
    price: 25000,
    info(val){
        console.log(val);
    }
}

// function find(params:string): string[] {
function find <T> (params:T): T[] {
    return [params]
}

find('dfg')
find(5)
find<boolean>(val2)