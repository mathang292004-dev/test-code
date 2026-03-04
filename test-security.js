// Test CodeQL XSS detection example

export function testSecurity(userInput) {
  return "<h1>" + userInput + "</h1>";
}