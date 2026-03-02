/**
 * Node.js Calculator Module
 * 
 * Supports the following operations:
 * - Addition: add two or more numbers
 * - Subtraction: subtract numbers
 * - Multiplication: multiply numbers
 * - Division: divide numbers (with error handling for division by zero)
 */

// Addition operation
function add(...numbers) {
  return numbers.reduce((acc, num) => acc + num, 0);
}

// Subtraction operation
function subtract(...numbers) {
  if (numbers.length === 0) return 0;
  return numbers.reduce((acc, num) => acc - num);
}

// Multiplication operation
function multiply(...numbers) {
  return numbers.reduce((acc, num) => acc * num, 1);
}

// Division operation
function divide(...numbers) {
  if (numbers.length === 0) return 0;
  // Check for division by zero
  if (numbers.slice(1).includes(0)) {
    throw new Error('Cannot divide by zero');
  }
  return numbers.reduce((acc, num) => acc / num);
}

// Export functions for testing
module.exports = { add, subtract, multiply, divide };

// CLI functionality
if (require.main === module) {
  const args = process.argv.slice(2);

  if (args.length < 3) {
    console.error('Usage: calculator.js <operation> <number1> <number2> [number3] ...');
    console.error('Operations: add, subtract, multiply, divide');
    console.error('Example: calculator.js add 5 3');
    process.exit(1);
  }

  const operation = args[0].toLowerCase();
  const numbers = args.slice(1).map(num => parseFloat(num));

  // Validate that all arguments are valid numbers
  if (numbers.some(isNaN)) {
    console.error('Error: All arguments must be valid numbers');
    process.exit(1);
  }

  let result;

  try {
    if (operation === 'add') {
      result = add(...numbers);
      console.log(`${numbers.join(' + ')} = ${result}`);
    } else if (operation === 'subtract') {
      result = subtract(...numbers);
      console.log(`${numbers.join(' - ')} = ${result}`);
    } else if (operation === 'multiply') {
      result = multiply(...numbers);
      console.log(`${numbers.join(' × ')} = ${result}`);
    } else if (operation === 'divide') {
      result = divide(...numbers);
      console.log(`${numbers.join(' ÷ ')} = ${result}`);
    } else {
      console.error(`Error: Unknown operation '${operation}'`);
      console.error('Valid operations: add, subtract, multiply, divide');
      process.exit(1);
    }
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}
