// Step 1: Pehle us asli function ko import karo jise test karna hai
const { validateUser } = require('./auth');

// Step 2: describe() - Yeh Jest ka diya hua ek tarika hai tests ko group karne ka.
// Isme pehla part ek naam hota hai (kuch bhi rakh do), aur dusra part ek function `() => {}` hota hai.
describe('Hamara Pehla Test Suite', () => {

  // Step 3: test() - Yeh tumhara asli ek single test case hai.
  test('Sahi naam daalne par welcome message aana chahiye', () => {
    
    // Humne asli function ko 'Farhan' naam dekar chalaya aur uska result ek variable me rakh liya
    const result = validateUser('Farhan');

    // Step 4: expect() aur Matcher (.toBe)
    // expect() ka matlab hai "Main umeed karta hoon..."
    // toBe() ka matlab hai "...ki yeh value iske barabar hogi."
    expect(result).toBe('Welcome Farhan'); 
  });

});