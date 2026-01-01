/**
 * ============================================
 *  JAVASCRIPT FUNDAMENTAL -> ADVANCED MASTER FILE
 *  Belajar dari level junior sampai advanced
 *  Semua materi dijelaskan lewat komentar
 * ============================================
 *
 * Cara membaca file ini:
 * - Setiap topik dibagi per bagian
 * - Ada konsep, contoh kode, dan best practice
 * - Jalankan di browser / Node.js untuk eksperimen
 *
 * Tujuan:
 * ✔ Memahami konsep inti JavaScript
 * ✔ Paham cara kerja di bawah permukaan
 * ✔ Siap ke level backend / frontend professional
 *
 * Catatan:
 * Jangan hanya dibaca. Ubah, hapus, eksperimen sendiri.
 */



/* =====================================================
 * SECTION 1
 * VARIABEL & TIPE DATA (BEGINNER / JUNIOR)
 * ===================================================== */

let name = "Fiqtor"       // string
let age = 25              // number
let isProgrammer = true   // boolean
let emptyValue = null     // null
let notDefined            // undefined

// Template string (lebih rapi)
let intro = `Halo, saya ${name}, umur ${age}`

console.log(intro)



/* =====================================================
 * SECTION 2
 * OPERATOR DASAR
 * ===================================================== */

let a = 10
let b = 3

console.log(a + b) // tambah
console.log(a - b) // kurang
console.log(a * b) // kali
console.log(a / b) // bagi
console.log(a % b) // sisa bagi

// Perbandingan
console.log(5 == "5")   // true (loose comparison)
console.log(5 === "5")  // false (strict, disarankan)



/* =====================================================
 * SECTION 3
 * CONTROL FLOW (IF, LOOP, SWITCH)
 * ===================================================== */

let score = 85

if (score >= 90) {
    console.log("Grade A")
} else if (score >= 80) {
    console.log("Grade B")
} else {
    console.log("Grade C")
}

// Loop for
for (let i = 1; i <= 5; i++) {
    console.log("Loop ke", i)
}

// While
let counter = 3
while (counter > 0) {
    console.log("Countdown:", counter)
    counter--
}

// Switch
let role = "admin"
switch (role) {
    case "admin":
        console.log("akses penuh")
        break
    case "user":
        console.log("akses terbatas")
        break
    default:
        console.log("tidak dikenal")
}



/* =====================================================
 * SECTION 4
 * FUNCTION (DECLARATION, EXPRESSION, ARROW)
 * ===================================================== */

// Function declaration
function sayHello(name) {
    return `Hello ${name}`
}

// Function expression
const multiply = function (x, y) {
    return x * y
}

// Arrow function
const add = (x, y) => x + y

console.log(sayHello("Fiqtor"))
console.log(multiply(3, 4))
console.log(add(10, 5))

// Default parameter
function greet(name = "Guest") {
    console.log("Welcome", name)
}



/* =====================================================
 * SECTION 5
 * ARRAY & HIGH ORDER FUNCTION
 * map / filter / reduce
 * ===================================================== */

const numbers = [1, 2, 3, 4, 5]

// map => transform value
const squared = numbers.map(n => n * 2)

// filter => memilih data
const even = numbers.filter(n => n % 2 === 0)

// reduce => akumulasi nilai
const sum = numbers.reduce((total, n) => total + n, 0)

console.log({ squared, even, sum })



/* =====================================================
 * SECTION 6
 * OBJECT (CORE DASAR UNTUK OOP)
 * ===================================================== */

const user = {
    name: "Fiqtor",
    city: "Jakarta",
    skills: ["JS", "Node", "SQL"],

    introduce() {
        return `Hi, I'm ${this.name} from ${this.city}`
    }
}

console.log(user.introduce())

// Destructuring object
const { name: userName, city } = user

console.log(userName, city)



/* =====================================================
 * SECTION 7
 * SPREAD & REST OPERATOR
 * ===================================================== */

const arr1 = [1, 2]
const arr2 = [3, 4]

const merged = [...arr1, ...arr2]

console.log(merged)

function sumAll(...nums) {
    return nums.reduce((a, b) => a + b, 0)
}

console.log(sumAll(1, 2, 3, 4))



/* =====================================================
 * SECTION 8
 * ASYNCHRONOUS JAVASCRIPT
 * CALLBACK -> PROMISE -> ASYNC AWAIT
 * ===================================================== */


// Simulasi request lambat
function getData(callback) {
    setTimeout(() => {
        callback("Data diterima")
    }, 1000)
}

getData(result => console.log(result))


// PROMISE
function fetchUser() {
    return new Promise(resolve => {
        setTimeout(() => resolve({ id: 1, name: "User" }), 1000)
    })
}

fetchUser().then(res => console.log(res))


// ASYNC AWAIT
async function loadUser() {
    const user = await fetchUser()
    console.log("Async user:", user)
}

loadUser()



/* =====================================================
 * SECTION 9
 * ERROR HANDLING
 * ===================================================== */

function divide(x, y) {
    if (y === 0) {
        throw new Error("Tidak bisa dibagi nol")
    }
    return x / y
}

try {
    console.log(divide(10, 2))
    console.log(divide(10, 0))
} catch (err) {
    console.log("Error:", err.message)
} finally {
    console.log("Selesai eksekusi fungsi divide")
}



/* =====================================================
 * SECTION 10
 * OOP (CLASS, INHERITANCE, POLYMORPHISM)
 * ===================================================== */

class Person {
    constructor(name) {
        this.name = name
    }

    speak() {
        return `${this.name} is speaking`
    }
}

class Developer extends Person {
    constructor(name, stack) {
        super(name)
        this.stack = stack
    }

    speak() {
        return `${this.name} codes in ${this.stack}`
    }
}

const dev = new Developer("Fiqtor", "Node.js")
console.log(dev.speak())



/* =====================================================
 * SECTION 11
 * MODULE PATTERN (ADVANCED FOR BACKEND & FRONTEND)
 * ===================================================== */

const MathModule = (() => {
    function add(a, b) { return a + b }
    function sub(a, b) { return a - b }

    return { add, sub }
})()

console.log(MathModule.add(5, 3))



/* =====================================================
 * SECTION 12
 * CLOSURE (INTERVIEW MATERIAL)
 * ===================================================== */

function counterFactory() {
    let count = 0

    return function () {
        count++
        return count
    }
}

const counter1 = counterFactory()

console.log(counter1())
console.log(counter1())
console.log(counter1())



/* =====================================================
 * SECTION 13
 * EVENT LOOP & TASK QUEUE (ADVANCED CORE)
 * ===================================================== */

console.log("Start")

setTimeout(() => console.log("Timeout executed"), 0)

Promise.resolve().then(() => console.log("Microtask executed"))

console.log("End")

// Output urutan:
// Start
// End
// Microtask executed
// Timeout executed



/* =====================================================
 * SECTION 14
 * DATA STRUCTURE IMPLEMENTATION
 * STACK & QUEUE (INTERVIEW LEVEL)
 * ===================================================== */

// Stack (LIFO)
class Stack {
    constructor() {
        this.data = []
    }

    push(x) { this.data.push(x) }
    pop() { return this.data.pop() }
}

const stack = new Stack()
stack.push(1)
stack.push(2)
console.log(stack.pop())


// Queue (FIFO)
class Queue {
    constructor() {
        this.data = []
    }

    enqueue(x) { this.data.push(x) }
    dequeue() { return this.data.shift() }
}

const queue = new Queue()
queue.enqueue(10)
queue.enqueue(20)
console.log(queue.dequeue())



/* =====================================================
 * SECTION 15
 * FUNCTIONAL PROGRAMMING CONCEPT
 * PURE FUNCTION + IMMUTABILITY
 * ===================================================== */

const addTax = price => price + price * 0.1

const cart = [10000, 20000]

const updatedCart = cart.map(addTax)

console.log({ cart, updatedCart })



/* =====================================================
 * SECTION 16
 * BEST PRACTICE & CLEAN CODE NOTES
 * =====================================================
 *
 * 1. Gunakan const jika tidak berubah
 * 2. Hindari var
 * 3. Pakai === dibanding ==
 * 4. Pisahkan logic ke function kecil
 * 5. Pastikan error handling ada
 * 6. Tulis nama variabel yang bermakna
 *
 * Ini penting untuk kerja real-world & review code tim
 */



/**
 * ============================================
 * END OF MASTER FILE
 * ============================================
 *
 * Kalau kamu mau:
 * - versi modular (split per folder)
 * - versi Node.js backend style
 * - versi browser + DOM manipulation
 *
 * bilang saja, nanti aku buatkan lanjutannya.
 */
