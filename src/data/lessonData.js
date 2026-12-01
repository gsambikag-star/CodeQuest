

const lessonData = {
  Python: {
    "Introduction to Python": {
      description: "Python is a high-level, interpreted, general-purpose programming language known for readable syntax. It is used in automation, web development, data science, machine learning and scripting.",
      concepts: [
        "Python code is executed by an interpreter.",
        "Indentation defines blocks of code.",
        "The print() function displays information.",
        "Python is dynamically typed."
      ],
      example: `print("Hello, World!")
print("Welcome to Python")`,
      output: `Hello, World!
Welcome to Python`,
    },

    "Variables and Data Types": {
      description: "Variables are names that refer to values. Python determines a variable's type from the value assigned to it. Common built-in types include int, float, str and bool.",
      concepts: [
        "Use = to assign a value.",
        "int stores whole numbers.",
        "float stores decimal numbers.",
        "str stores text and bool stores True or False."
      ],
      example: `name = "Asha"
age = 20
cgpa = 9.2
is_student = True

print(name, age, cgpa, is_student)
print(type(age).__name__)`,
      output: `Asha 20 9.2 True
int`,
    },

    "Operators": {
      description: "Operators perform calculations and comparisons or combine logical conditions. Python supports arithmetic, comparison, assignment, logical and membership operators.",
      concepts: [
        "Arithmetic: +, -, *, /, //, %, **.",
        "Comparison operators return True or False.",
        "and, or and not combine conditions.",
        "Use parentheses to make expression order clear."
      ],
      example: `a = 10
b = 3
print(a + b)
print(a // b)
print(a % b)
print(a > b and b > 0)`,
      output: `13
3
1
True`,
    },

    "Conditional Statements": {
      description: "Conditional statements let a program choose which block to execute based on whether a condition is true. Python uses if, elif and else for branching.",
      concepts: [
        "if checks the first condition.",
        "elif checks another condition when earlier conditions are false.",
        "else handles all remaining cases.",
        "Indentation groups each branch."
      ],
      example: `marks = 82

if marks >= 90:
    print("Grade A")
elif marks >= 75:
    print("Grade B")
else:
    print("Keep practising")`,
      output: `Grade B`,
    },

    "Loops": {
      description: "Loops repeat a block of code. A for loop commonly iterates over a sequence, while a while loop repeats as long as its condition remains true.",
      concepts: [
        "for iterates through items.",
        "range() generates a sequence of integers.",
        "while repeats while a condition is true.",
        "break exits a loop and continue skips to the next iteration."
      ],
      example: `for number in range(1, 4):
    print(number)

count = 2
while count > 0:
    print("Go")
    count -= 1`,
      output: `1
2
3
Go
Go`,
    },

    "Functions": {
      description: "A function is a reusable block of code defined with def. Functions can accept parameters and return a result to the code that called them.",
      concepts: [
        "Define a function using def.",
        "Parameters receive input values.",
        "return sends a result back.",
        "A function runs when it is called."
      ],
      example: `def add(a, b):
    return a + b

result = add(4, 6)
print(result)`,
      output: `10`,
    },

    "Lists and Tuples": {
      description: "Lists and tuples store ordered collections of items. Lists are mutable, so their contents can change; tuples are immutable after creation.",
      concepts: [
        "Lists use square brackets.",
        "Tuples use parentheses.",
        "Indexing starts at zero.",
        "append() adds an item to a list."
      ],
      example: `fruits = ["apple", "mango"]
fruits.append("grape")
point = (3, 5)

print(fruits)
print(point[0])`,
      output: `['apple', 'mango', 'grape']
3`,
    },

    "Dictionaries and Sets": {
      description: "A dictionary stores key-value pairs, while a set stores unique elements. These collections are useful for fast lookup and removing duplicates.",
      concepts: [
        "Dictionaries use keys to access values.",
        "Sets contain no duplicate elements.",
        "Use dict[key] to retrieve a value.",
        "add() inserts an item into a set."
      ],
      example: `student = {"name": "Ravi", "year": 2}
skills = {"Python", "Java", "Python"}
skills.add("C")

print(student["name"])
print(sorted(skills))`,
      output: `Ravi
['C', 'Java', 'Python']`,
    },

    "File Handling": {
      description: "File handling lets a program read information from files and write information to them. The with statement is recommended because it closes the file automatically.",
      concepts: [
        "open() opens a file.",
        "Use r to read, w to overwrite and a to append.",
        "write() writes text.",
        "with manages the file resource safely."
      ],
      example: `with open("notes.txt", "w") as file:
    file.write("CodeQuest")

with open("notes.txt", "r") as file:
    print(file.read())`,
      output: `CodeQuest`,
    },

    "Exception Handling": {
      description: "Exceptions are errors that occur while a program runs. try and except let a program handle expected errors instead of stopping unexpectedly.",
      concepts: [
        "Put risky code inside try.",
        "except handles a matching exception.",
        "else runs when no exception occurs.",
        "finally runs whether an exception occurred or not."
      ],
      example: `try:
    number = int("abc")
except ValueError:
    print("Please enter a valid number")
finally:
    print("Finished")`,
      output: `Please enter a valid number
Finished`,
    },

    "Object-Oriented Programming": {
      description: "Object-oriented programming organizes code around classes and objects. A class defines data and behaviour, while an object is an instance of that class.",
      concepts: [
        "A class is a blueprint.",
        "An object is created from a class.",
        "__init__ initializes an object.",
        "self refers to the current instance."
      ],
      example: `class Student:
    def __init__(self, name):
        self.name = name

    def greet(self):
        print("Hello", self.name)

student = Student("Maya")
student.greet()`,
      output: `Hello Maya`,
    },

    "Decorators": {
      description: "A decorator is a function that wraps another function to add or change behaviour without editing the original function's body.",
      concepts: [
        "Functions can be passed as values.",
        "A decorator accepts a function.",
        "The wrapper runs extra behaviour.",
        "@decorator is decorator syntax."
      ],
      example: `def announce(func):
    def wrapper():
        print("Starting")
        func()
    return wrapper

@announce
def study():
    print("Studying Python")

study()`,
      output: `Starting
Studying Python`,
    },

    "Generators": {
      description: "Generators produce values one at a time using yield. They can be memory-efficient when working with large sequences because they do not need to store every result at once.",
      concepts: [
        "yield produces a value and pauses the function.",
        "Calling a generator function returns an iterator.",
        "next() requests the next value.",
        "Generators are useful for streams and large data."
      ],
      example: `def count_up_to_three():
    for number in range(1, 4):
        yield number

for value in count_up_to_three():
    print(value)`,
      output: `1
2
3`,
    },

    "Multithreading": {
      description: "Multithreading allows multiple threads to make progress within one process. It is commonly useful for I/O-bound work such as waiting for network or file operations.",
      concepts: [
        "A thread is a unit of execution.",
        "threading provides thread support.",
        "start() begins a thread.",
        "join() waits for a thread to finish."
      ],
      example: `import threading

def greet():
    print("Hello from a thread")

worker = threading.Thread(target=greet)
worker.start()
worker.join()
print("Main thread finished")`,
      output: `Hello from a thread
Main thread finished`,
    },

    "Advanced Python Modules": {
      description: "Python's standard library contains modules that provide reusable tools. Importing modules such as math, random, datetime and pathlib avoids rewriting common functionality.",
      concepts: [
        "import makes a module available.",
        "Use module.function() to call a function.",
        "The standard library ships with Python.",
        "Third-party packages can be installed when needed."
      ],
      example: `import math
from pathlib import Path

print(math.sqrt(81))
print(Path("notes.txt").suffix)`,
      output: `9.0
.txt`,
    },
  },


  Java: {
    "Introduction to Java": {
      description: "Java is a class-based, object-oriented programming language. Java source code is compiled to bytecode that runs on the Java Virtual Machine (JVM).",
      concepts: [
        "A Java application commonly starts in main().",
        "Class names conventionally use PascalCase.",
        "System.out.println() prints a line.",
        "The JVM runs Java bytecode."
      ],
      example: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
      output: `Hello, World!`,
    },

    "Variables and Data Types": {
      description: "Java variables have declared types. Primitive types include int, double, char and boolean; reference types include String, arrays and objects.",
      concepts: [
        "Declare a type before the variable name.",
        "int stores whole numbers.",
        "double stores decimal numbers.",
        "String stores text and boolean stores true or false."
      ],
      example: `public class Main {
    public static void main(String[] args) {
        String name = "Asha";
        int age = 20;
        double cgpa = 9.2;
        boolean student = true;
        System.out.println(name + " " + age + " " + cgpa + " " + student);
    }
}`,
      output: `Asha 20 9.2 true`,
    },

    "Operators": {
      description: "Java operators perform arithmetic, comparisons, logical operations and assignments. Their result depends on the operand types and operator precedence.",
      concepts: [
        "Arithmetic includes +, -, *, / and %.",
        "Relational operators compare values.",
        "&&, || and ! are logical operators.",
        "Use parentheses to clarify complex expressions."
      ],
      example: `public class Main {
    public static void main(String[] args) {
        int a = 10, b = 3;
        System.out.println(a + b);
        System.out.println(a % b);
        System.out.println(a > b && b > 0);
    }
}`,
      output: `13
1
true`,
    },

    "Conditional Statements": {
      description: "Conditional statements control which code runs. Java supports if, else if, else and switch for selecting a path based on a condition or value.",
      concepts: [
        "if evaluates a boolean condition.",
        "else if checks another condition.",
        "else is the fallback branch.",
        "switch is useful for matching one value against cases."
      ],
      example: `public class Main {
    public static void main(String[] args) {
        int marks = 82;
        if (marks >= 90) {
            System.out.println("Grade A");
        } else if (marks >= 75) {
            System.out.println("Grade B");
        } else {
            System.out.println("Keep practising");
        }
    }
}`,
      output: `Grade B`,
    },

    "Loops": {
      description: "Loops repeat statements. Java provides for, while and do-while loops, each suited to different repetition patterns.",
      concepts: [
        "for is useful when the iteration count is known.",
        "while checks its condition before each iteration.",
        "do-while runs its body at least once.",
        "break exits and continue skips an iteration."
      ],
      example: `public class Main {
    public static void main(String[] args) {
        for (int i = 1; i <= 3; i++) {
            System.out.println(i);
        }
    }
}`,
      output: `1
2
3`,
    },

    "Arrays and Strings": {
      description: "An array stores a fixed-size sequence of elements of one type. String represents text and provides methods for examining and manipulating character sequences.",
      concepts: [
        "Array indexes start at zero.",
        "Use length to get an array's size.",
        "String is an object and is immutable.",
        "Use equals() to compare String contents."
      ],
      example: `public class Main {
    public static void main(String[] args) {
        int[] marks = {80, 90, 85};
        String name = "CodeQuest";
        System.out.println(marks[1]);
        System.out.println(name.length());
    }
}`,
      output: `90
9`,
    },

    "Methods": {
      description: "A method is a named block of code declared inside a class. Methods can accept parameters, return values and help divide a program into reusable tasks.",
      concepts: [
        "A method has a return type and name.",
        "Parameters provide input.",
        "void means no value is returned.",
        "A method runs when it is called."
      ],
      example: `public class Main {
    static int add(int a, int b) {
        return a + b;
    }

    public static void main(String[] args) {
        System.out.println(add(4, 6));
    }
}`,
      output: `10`,
    },

    "Inheritance": {
      description: "Inheritance allows a class to reuse and extend another class. The child class inherits accessible members from its parent class using the extends keyword.",
      concepts: [
        "extends establishes class inheritance.",
        "A child class can add its own methods.",
        "super refers to the parent-class part.",
        "Java classes support single class inheritance."
      ],
      example: `class Animal {
    void eat() {
        System.out.println("Eating");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Barking");
    }
}

public class Main {
    public static void main(String[] args) {
        Dog dog = new Dog();
        dog.eat();
        dog.bark();
    }
}`,
      output: `Eating
Barking`,
    },

    "Polymorphism": {
      description: "Polymorphism lets one interface or parent type represent objects with different behaviours. Method overriding is a common runtime form of polymorphism.",
      concepts: [
        "A parent reference can refer to a child object.",
        "Overridden methods are selected at runtime.",
        "@Override documents an override.",
        "Polymorphism reduces dependence on concrete classes."
      ],
      example: `class Animal {
    void sound() {
        System.out.println("Some sound");
    }
}

class Cat extends Animal {
    @Override
    void sound() {
        System.out.println("Meow");
    }
}

public class Main {
    public static void main(String[] args) {
        Animal pet = new Cat();
        pet.sound();
    }
}`,
      output: `Meow`,
    },

    "Exception Handling": {
      description: "Java exceptions represent unusual conditions during execution. try, catch and finally provide structured handling, while throw and throws are used to raise or declare exceptions.",
      concepts: [
        "Put statements that may fail in try.",
        "catch handles a matching exception type.",
        "finally is used for cleanup.",
        "Specific exception types are preferable to catching Exception broadly."
      ],
      example: `public class Main {
    public static void main(String[] args) {
        try {
            int result = 10 / 0;
            System.out.println(result);
        } catch (ArithmeticException error) {
            System.out.println("Cannot divide by zero");
        } finally {
            System.out.println("Finished");
        }
    }
}`,
      output: `Cannot divide by zero
Finished`,
    },

    "Collections Framework": {
      description: "The Java Collections Framework provides interfaces and classes for storing and processing groups of objects, including List, Set, Queue and Map.",
      concepts: [
        "ArrayList is a resizable List.",
        "HashSet stores unique elements.",
        "HashMap stores key-value pairs.",
        "Choose a collection based on ordering, uniqueness and lookup needs."
      ],
      example: `import java.util.ArrayList;

public class Main {
    public static void main(String[] args) {
        ArrayList<String> languages = new ArrayList<>();
        languages.add("Java");
        languages.add("Python");
        System.out.println(languages);
    }
}`,
      output: `[Java, Python]`,
    },

    "Multithreading": {
      description: "Multithreading enables a Java program to run multiple threads concurrently. Threads can be created using Thread or by submitting tasks to an executor.",
      concepts: [
        "A thread is an independent execution path.",
        "start() schedules a thread to run.",
        "run() contains the task's code.",
        "Shared mutable data may need synchronization."
      ],
      example: `public class Main {
    public static void main(String[] args) throws InterruptedException {
        Thread worker = new Thread(() ->
            System.out.println("Worker running")
        );
        worker.start();
        worker.join();
        System.out.println("Main finished");
    }
}`,
      output: `Worker running
Main finished`,
    },

    "Generics": {
      description: "Generics let classes, interfaces and methods work with specified types while providing compile-time type safety. They reduce the need for unsafe casts.",
      concepts: [
        "Type parameters are written in angle brackets.",
        "A generic class can work with different reference types.",
        "Use diamond syntax when the type can be inferred.",
        "Generics improve reuse and type checking."
      ],
      example: `class Box<T> {
    private T value;

    void set(T value) {
        this.value = value;
    }

    T get() {
        return value;
    }
}

public class Main {
    public static void main(String[] args) {
        Box<String> box = new Box<>();
        box.set("Hello");
        System.out.println(box.get());
    }
}`,
      output: `Hello`,
    },

    "Lambda Expressions": {
      description: "Lambda expressions provide a concise way to represent behaviour for a functional interface. They are commonly used with collections and event-handling APIs.",
      concepts: [
        "A lambda uses the -> operator.",
        "A functional interface has one abstract method.",
        "Parameters can often have inferred types.",
        "Lambdas can make callback code shorter."
      ],
      example: `import java.util.Arrays;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("Maya", "Ravi");
        names.forEach(name -> System.out.println(name));
    }
}`,
      output: `Maya
Ravi`,
    },

    "Stream API": {
      description: "The Stream API processes sequences of data through operations such as filter, map and collect. A stream pipeline describes a computation without changing the original collection.",
      concepts: [
        "filter selects matching elements.",
        "map transforms each element.",
        "Terminal operations trigger processing.",
        "Streams are not collections and are generally consumed once."
      ],
      example: `import java.util.Arrays;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4);
        numbers.stream()
            .filter(n -> n % 2 == 0)
            .forEach(System.out::println);
    }
}`,
      output: `2
4`,
    },
  },


  JavaScript: {
    "Introduction to JavaScript": {
      description: "Learn what JavaScript is and how it makes websites interactive.",
      concepts: [
        "JavaScript is a programming language used to create dynamic web pages.",
        "It runs in browsers and on servers using environments like Node.js.",
        "JavaScript works alongside HTML and CSS.",
        "It can respond to user actions such as clicks and form submissions."
      ],
      example: `console.log("Hello, JavaScript!");`,
      output: `Hello, JavaScript!`
    },

    "Variables and Data Types": {
      description: "Understand how to store information using variables.",
      concepts: [
        "Variables store values in a program.",
        "Use let for variables that can change.",
        "Use const for values that should not be reassigned.",
        "Common types include string, number, boolean, undefined and null."
      ],
      example: `let name = "Ambika";
const age = 20;
let isStudent = true;

console.log(name);
console.log(age);
console.log(isStudent);`,
      output: `Ambika
20
true`
    },

    "Operators": {
      description: "Learn how to perform calculations and comparisons.",
      concepts: [
        "Arithmetic operators include +, -, *, / and %.",
        "Comparison operators compare two values.",
        "Logical operators include &&, || and !.",
        "Assignment operators assign or update values."
      ],
      example: `let a = 10;
let b = 3;

console.log(a + b);
console.log(a % b);
console.log(a > b);
console.log(a === b);`,
      output: `13
1
true
false`
    },

    "Conditional Statements": {
      description: "Make decisions in JavaScript using conditions.",
      concepts: [
        "if executes code when a condition is true.",
        "else executes when the if condition is false.",
        "else if checks additional conditions.",
        "switch is useful when comparing one value against multiple cases."
      ],
      example: `let marks = 85;

if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 75) {
  console.log("Grade B");
} else {
  console.log("Needs improvement");
}`,
      output: `Grade B`
    },

    "Loops": {
      description: "Repeat instructions using different types of loops.",
      concepts: [
        "for loops repeat code a fixed number of times.",
        "while loops continue while a condition is true.",
        "do...while executes at least once.",
        "break stops a loop and continue skips the current iteration."
      ],
      example: `for (let i = 1; i <= 5; i++) {
  console.log(i);
}`,
      output: `1
2
3
4
5`
    },

    "Functions": {
      description: "Organize reusable code using functions.",
      concepts: [
        "Functions are reusable blocks of code.",
        "Parameters receive input values.",
        "return sends a result back to the caller.",
        "Arrow functions provide a shorter function syntax."
      ],
      example: `function add(a, b) {
  return a + b;
}

const result = add(10, 5);
console.log(result);

const greet = (name) => "Hello " + name;
console.log(greet("Ambika"));`,
      output: `15
Hello Ambika`
    },

    "Arrays and Array Methods": {
      description: "Store multiple values and manipulate them using array methods.",
      concepts: [
        "Arrays store multiple values in one variable.",
        "Indexes start from zero.",
        "push adds an element and pop removes the last element.",
        "map, filter and reduce help process array data."
      ],
      example: `let numbers = [1, 2, 3, 4, 5];

let doubled = numbers.map(n => n * 2);
let even = numbers.filter(n => n % 2 === 0);

console.log(doubled);
console.log(even);`,
      output: `[2, 4, 6, 8, 10]
[2, 4]`
    },

    "Objects and Properties": {
      description: "Represent real-world entities using JavaScript objects.",
      concepts: [
        "Objects store data as key-value pairs.",
        "Properties describe an object.",
        "Methods are functions stored inside objects.",
        "Use dot notation or bracket notation to access properties."
      ],
      example: `const student = {
  name: "Ambika",
  age: 20,
  course: "Computer Science"
};

console.log(student.name);
console.log(student.course);`,
      output: `Ambika
Computer Science`
    },

    "DOM Manipulation": {
      description: "Learn how JavaScript interacts with HTML elements.",
      concepts: [
        "DOM stands for Document Object Model.",
        "The DOM represents an HTML page as a tree of objects.",
        "getElementById selects an element using its ID.",
        "textContent and innerHTML can update page content."
      ],
      example: `// HTML: <h1 id="title">Welcome</h1>

const heading = document.getElementById("title");
heading.textContent = "Welcome to CodeQuest!";`,
      output: `The heading changes to:
Welcome to CodeQuest!`
    },

    "Events and Event Handling": {
      description: "Make web pages respond to user interactions.",
      concepts: [
        "Events occur when users interact with a page.",
        "Examples include click, input, submit and keydown.",
        "addEventListener attaches an event handler.",
        "Event objects provide information about an event."
      ],
      example: `// HTML: <button id="myButton">Click Me</button>

const button = document.getElementById("myButton");

button.addEventListener("click", () => {
  console.log("Button clicked!");
});`,
      output: `Button clicked! (when the button is clicked)`
    },

    "ES6+ Features": {
      description: "Explore modern JavaScript features introduced in ES6 and later.",
      concepts: [
        "Template literals make string formatting easier.",
        "Destructuring extracts values from arrays and objects.",
        "Spread syntax expands iterable values.",
        "Default parameters provide fallback values."
      ],
      example: `const name = "Ambika";
console.log(\`Hello, \${name}!\`);

const numbers = [1, 2, 3];
const copy = [...numbers, 4];

console.log(copy);`,
      output: `Hello, Ambika!
[1, 2, 3, 4]`
    },

    "Asynchronous JavaScript": {
      description: "Understand how JavaScript handles tasks that take time.",
      concepts: [
        "Asynchronous code allows other operations to continue while waiting.",
        "Callbacks are functions passed to other functions.",
        "Promises represent future completion or failure.",
        "async and await make promise-based code easier to read."
      ],
      example: `function getData() {
  return new Promise(resolve => {
    setTimeout(() => resolve("Data received"), 1000);
  });
}

async function displayData() {
  const result = await getData();
  console.log(result);
}

displayData();`,
      output: `Data received (after approximately 1 second)`
    },

    "Error Handling": {
      description: "Handle unexpected problems without crashing your program.",
      concepts: [
        "Errors can occur during program execution.",
        "try contains code that may cause an error.",
        "catch handles errors.",
        "finally executes whether an error occurs or not.",
        "throw can create custom errors."
      ],
      example: `try {
  let result = 10 / 0;

  if (!Number.isFinite(result)) {
    throw new Error("Invalid result");
  }
} catch (error) {
  console.log(error.message);
} finally {
  console.log("Program finished");
}`,
      output: `Invalid result
Program finished`
    },

    "Classes and Inheritance": {
      description: "Use object-oriented programming concepts in JavaScript.",
      concepts: [
        "Classes act as blueprints for objects.",
        "Constructors initialize object properties.",
        "Methods define object behavior.",
        "Inheritance allows a class to extend another class."
      ],
      example: `class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(this.name + " makes a sound");
  }
}

class Dog extends Animal {
  bark() {
    console.log(this.name + " barks");
  }
}

const dog = new Dog("Tommy");
dog.speak();
dog.bark();`,
      output: `Tommy makes a sound
Tommy barks`
    },

    "Modules and APIs": {
      description: "Organize JavaScript code into modules and communicate with APIs.",
      concepts: [
        "Modules split code into reusable files.",
        "export makes functions and values available to other files.",
        "import brings exported values into a file.",
        "fetch is commonly used to request data from APIs."
      ],
      example: `// math.js
export function add(a, b) {
  return a + b;
}

// app.js
import { add } from "./math.js";

console.log(add(5, 7));`,
      output: `12`
    }
  },


  C: {
    "Introduction to C": {
      description: "Understand the C programming language and write your first C program.",
      concepts: [
        "C is a general-purpose procedural programming language.",
        "It was developed by Dennis Ritchie.",
        "C is widely used in operating systems and embedded systems.",
        "Every C program starts execution from the main function."
      ],
      example: `#include <stdio.h>

int main() {
    printf("Hello, CodeQuest!");
    return 0;
}`,
      output: `Hello, CodeQuest!`
    },

    "Variables and Data Types": {
      description: "Learn how to store different types of data in C.",
      concepts: [
        "Variables store data in memory.",
        "int stores integers.",
        "float stores decimal numbers.",
        "char stores a single character.",
        "double stores decimal values with greater precision."
      ],
      example: `#include <stdio.h>

int main() {
    int age = 20;
    float marks = 95.5;
    char grade = 'A';

    printf("%d\\n", age);
    printf("%.1f\\n", marks);
    printf("%c", grade);

    return 0;
}`,
      output: `20
95.5
A`
    },

    "Operators": {
      description: "Perform calculations and comparisons using C operators.",
      concepts: [
        "Arithmetic operators include +, -, *, / and %.",
        "Relational operators compare values.",
        "Logical operators include &&, || and !.",
        "Assignment operators assign values to variables."
      ],
      example: `#include <stdio.h>

int main() {
    int a = 10, b = 3;

    printf("%d\\n", a + b);
    printf("%d\\n", a % b);
    printf("%d", a > b);

    return 0;
}`,
      output: `13
1
1`
    },

    "Conditional Statements": {
      description: "Make decisions in C using if, else and switch.",
      concepts: [
        "if executes code when a condition is true.",
        "else handles the alternative case.",
        "else if checks multiple conditions.",
        "switch selects a block based on a value."
      ],
      example: `#include <stdio.h>

int main() {
    int marks = 85;

    if (marks >= 90) {
        printf("Grade A");
    } else if (marks >= 75) {
        printf("Grade B");
    } else {
        printf("Needs improvement");
    }

    return 0;
}`,
      output: `Grade B`
    },

    "Loops": {
      description: "Repeat instructions using for, while and do-while loops.",
      concepts: [
        "for loops are useful when the number of repetitions is known.",
        "while loops continue while a condition is true.",
        "do-while executes at least once.",
        "break terminates a loop.",
        "continue skips the current iteration."
      ],
      example: `#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        printf("%d ", i);
    }

    return 0;
}`,
      output: `1 2 3 4 5`
    },

    "Functions": {
      description: "Divide programs into reusable blocks using functions.",
      concepts: [
        "Functions perform specific tasks.",
        "Function declarations specify how functions are used.",
        "Parameters pass information to functions.",
        "return sends a value back to the caller.",
        "Functions make programs easier to maintain."
      ],
      example: `#include <stdio.h>

int add(int a, int b) {
    return a + b;
}

int main() {
    int result = add(10, 5);
    printf("%d", result);

    return 0;
}`,
      output: `15`
    },

    "Arrays and Strings": {
      description: "Store multiple values and work with character strings.",
      concepts: [
        "Arrays store multiple elements of the same data type.",
        "Array indexes start from zero.",
        "Strings are character arrays ending with a null character.",
        "String functions are available through string.h."
      ],
      example: `#include <stdio.h>

int main() {
    int numbers[] = {10, 20, 30};

    printf("%d\\n", numbers[0]);
    printf("%d\\n", numbers[1]);
    printf("%d", numbers[2]);

    return 0;
}`,
      output: `10
20
30`
    },

    "Pointers": {
      description: "Understand memory addresses and pointers in C.",
      concepts: [
        "A pointer stores the address of another variable.",
        "& obtains the address of a variable.",
        "* accesses the value stored at an address.",
        "Pointers are important for dynamic memory and efficient programming."
      ],
      example: `#include <stdio.h>

int main() {
    int number = 25;
    int *ptr = &number;

    printf("%d\\n", number);
    printf("%d", *ptr);

    return 0;
}`,
      output: `25
25`
    },

    "Structures and Unions": {
      description: "Group related data using structures and unions.",
      concepts: [
        "A structure groups variables of different data types.",
        "Structure members have separate memory locations.",
        "A union shares memory among its members.",
        "Use the dot operator to access structure members."
      ],
      example: `#include <stdio.h>

struct Student {
    int id;
    char grade;
};

int main() {
    struct Student s = {101, 'A'};

    printf("%d\\n", s.id);
    printf("%c", s.grade);

    return 0;
}`,
      output: `101
A`
    },

    "File Handling": {
      description: "Read from and write to files using C.",
      concepts: [
        "FILE is used to represent a file stream.",
        "fopen opens a file.",
        "fprintf writes formatted data.",
        "fscanf reads formatted data.",
        "fclose closes an opened file."
      ],
      example: `#include <stdio.h>

int main() {
    FILE *file = fopen("notes.txt", "w");

    if (file == NULL) {
        printf("File error");
        return 1;
    }

    fprintf(file, "Welcome to C");
    fclose(file);

    printf("File written successfully");

    return 0;
}`,
      output: `File written successfully`
    },

    "Dynamic Memory Allocation": {
      description: "Allocate and release memory while a program is running.",
      concepts: [
        "Dynamic memory is allocated during runtime.",
        "malloc allocates a block of memory.",
        "calloc allocates and initializes memory to zero.",
        "realloc changes an allocated block's size.",
        "free releases allocated memory."
      ],
      example: `#include <stdio.h>
#include <stdlib.h>

int main() {
    int *numbers = malloc(3 * sizeof(int));

    if (numbers == NULL) {
        return 1;
    }

    numbers[0] = 10;
    numbers[1] = 20;
    numbers[2] = 30;

    printf("%d %d %d",
        numbers[0], numbers[1], numbers[2]);

    free(numbers);

    return 0;
}`,
      output: `10 20 30`
    },

    "Recursion": {
      description: "Solve problems by making a function call itself.",
      concepts: [
        "Recursion occurs when a function calls itself.",
        "A base case stops recursive calls.",
        "Each recursive call solves a smaller problem.",
        "Missing base cases can cause infinite recursion."
      ],
      example: `#include <stdio.h>

int factorial(int n) {
    if (n == 0) {
        return 1;
    }

    return n * factorial(n - 1);
}

int main() {
    printf("%d", factorial(5));
    return 0;
}`,
      output: `120`
    },

    "Preprocessor Directives": {
      description: "Learn how preprocessor instructions work before compilation.",
      concepts: [
        "#include adds header files.",
        "#define creates macros.",
        "Conditional directives include #ifdef and #ifndef.",
        "Preprocessor directives begin with #."
      ],
      example: `#include <stdio.h>

#define PI 3.14

int main() {
    float radius = 2;
    float area = PI * radius * radius;

    printf("%.2f", area);

    return 0;
}`,
      output: `12.56`
    },

    "Data Structures in C": {
      description: "Explore fundamental data structures and how they are implemented in C.",
      concepts: [
        "A stack follows Last In, First Out (LIFO).",
        "A queue follows First In, First Out (FIFO).",
        "Linked lists connect nodes using pointers.",
        "Trees organize data hierarchically.",
        "Data structures help organize and process information efficiently."
      ],
      example: `#include <stdio.h>

int main() {
    int stack[3];
    int top = -1;

    stack[++top] = 10;
    stack[++top] = 20;

    printf("%d\\n", stack[top]);
    printf("%d", stack[--top]);

    return 0;
}`,
      output: `20
10`
    },

    "Advanced C Concepts": {
      description: "Explore additional C concepts for writing efficient programs.",
      concepts: [
        "Function pointers store addresses of functions.",
        "Bitwise operators work directly on binary representations.",
        "Command-line arguments allow input when starting a program.",
        "Header files support modular programming.",
        "Understanding memory and pointers helps improve C programming skills."
      ],
      example: `#include <stdio.h>

int square(int n) {
    return n * n;
}

int main() {
    int (*operation)(int) = square;

    printf("%d\\n", operation(5));
    printf("%d", 5 & 3);

    return 0;
}`,
      output: `25
1`
    }
  }


};

export default lessonData;
