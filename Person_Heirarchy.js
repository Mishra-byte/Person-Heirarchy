// Base class
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    displayInfo() {
        console.log(`Name: ${this.name}, Age: ${this.age}`);
    }
}

// Student subclass
class Student extends Person {
    constructor(name, age, course) {
        super(name, age);
        this.course = course;
    }

    displayInfo() {
        super.displayInfo();
        console.log(`Course: ${this.course}`);
    }
}

// Teacher subclass
class Teacher extends Person {
    constructor(name, age, subject) {
        super(name, age);
        this.subject = subject;
    }

    displayInfo() {
        super.displayInfo();
        console.log(`Subject: ${this.subject}`);
    }
}

// Example instances
const student1 = new Student("Alice", 20, "Mathematics");
const teacher1 = new Teacher("Mr. Bob", 45, "Physics");

student1.displayInfo();
teacher1.displayInfo();
