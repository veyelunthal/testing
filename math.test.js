const data=require('./math')
test("Addition of two numbers",()=>{
    expect(data.addition("velu",3)).toBe("velu3");
})
test("Subtraction of two numbers",()=>{
    expect(data.subtraction(5,3)).toBe(2);
})
test("Multiplication of two numbers",()=>{
    expect(data.multiplication(2,3)).toBe(6);
})
test("Division of two numbers",()=>{
    expect(data.division(6,3)).toBe(2);
})
test("concatenation",()=>{
    expect(data.name("velu")).toBe("veluvelu");
})