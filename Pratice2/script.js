      let choice = "-";
      let a = 10,
        b = 5;

      switch (choice) {
        case "+":
          console.log("Addition =", a + b);
          break;
        case "-":
          console.log("Subtration =", a - b);
          break;
        case "*":
          console.log("Multiplication =", a * b);
          break;
        case "/":
          console.log("Division =", a / b);
          break;
        case "%":
          console.log("Moduls =", a % b);
          break;
        default:
          console.log("Invalid choice");
      }