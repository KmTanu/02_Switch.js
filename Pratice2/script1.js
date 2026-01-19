//  let choice;

      do {
        console.log("1.Enter the circle");
        console.log("2.Enter the Square");
        console.log("3. Enter the Rectangle");
        console.log("0. Exit");
        choice = Number(prompt("Enter the choice"));

        switch (choice) {
          case 1:
            let r = Number(prompt("Enter the radius"));
            let area = 3.14 * r * r;
            console.log("Area of circle: " + area);
            break;
          case 2:
            let s = Number(prompt("Enter the side"));
            let areas = s * s;
            console.log("Area of Square:" + areas);
            break;
          case 3:
            let l = Number(prompt("Enter the length"));
            let b = Number(prompt("Enter the breath"));

            let A = l * b;
            console.log("Area of rectangle:" + A);
            break;

          case 0:
            console.log("Exit");
            break;

          default:
            console.log("Invalid Choice");
        }
      } while (choice !== 0);