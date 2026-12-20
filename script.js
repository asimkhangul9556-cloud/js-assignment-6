// Step 2: Employee Role Access System

let role = prompt("Enter your role (admin / manager / developer / intern)");

switch (role.toLowerCase()) {
  case "admin":
    alert("Full System Access");
    break;

  case "manager":
    alert("Team Management Access");
    break;

  case "developer":
    alert("Code Access");
    break;

  case "intern":
    alert("Limited Access");
    break;

  default:
    alert("Invalid input. Please try again.");
}

// Step 3: Online Payment Method Selection

let payment = prompt("Choose payment method (credit / debit / upi / cod)");

switch (payment.toLowerCase()) {
  case "credit":
    alert("Payment through Credit Card");
    break;

  case "debit":
    alert("Payment through Debit Card");
    break;

  case "upi":
    alert("Payment through UPI");
    break;

  case "cod":
    alert("Cash on Delivery Selected");
    break;

  default:
    alert("Invalid input. Please try again.");
}

// Step 4: Order Status Checker

let status = prompt(
  "Enter order status (placed / packed / shipped / delivered / cancelled)",
);

switch (status.toLowerCase()) {
  case "placed":
    alert("Your order has been placed.");
    break;

  case "packed":
    alert("Your order has been packed.");
    break;

  case "shipped":
    alert("Your order is on the way.");
    break;

  case "delivered":
    alert("Your order has been delivered.");
    break;

  case "cancelled":
    alert("Your order has been cancelled.");
    break;

  default:
    alert("Invalid input. Please try again.");
}

// Step 5: Office Working Day Checker

let day = prompt("Enter day name (Monday - Sunday)");

switch (day.toLowerCase()) {
  case "monday":
  case "tuesday":
  case "wednesday":
  case "thursday":
  case "friday":
    alert("Working Day");
    break;

  case "saturday":
    alert("Half Day");
    break;

  case "sunday":
    alert("Holiday");
    break;

  default:
    alert("Invalid input. Please try again.");
}
