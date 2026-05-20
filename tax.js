// Write a program that takes input of someone's basic salary and benefits, adds them to find the gross salary then uses  the gross salary to find the NHIF. 
// To find the Kenya NHIF Rate using THIS LINK:  
// 1. Function to calculate gross salary
function calculateGrossSalary(basicSalary, benefits) {
    return basicSalary + benefits;
}

// 2. Function to calculate NHIF contribution
function calculateNHIF(grossSalary) {
    let nhifContribution;

    if (grossSalary <= 5999) {
        nhifContribution = 150;
    } else if (grossSalary <= 7999) {
        nhifContribution = 300;
    } else if (grossSalary <= 11999) {
        nhifContribution = 400;
    } else if (grossSalary <= 14999) {
        nhifContribution = 500;
    } else if (grossSalary <= 19999) {
        nhifContribution = 600;
    } else if (grossSalary <= 24999) {
        nhifContribution = 750;
    } else if (grossSalary <= 29999) {
        nhifContribution = 850;
    } else if (grossSalary <= 34999) {
        nhifContribution = 900;
    } else if (grossSalary <= 39999) {
        nhifContribution = 950;
    } else if (grossSalary <= 44999) {
        nhifContribution = 1000;
    } else if (grossSalary <= 49999) {
        nhifContribution = 1100;
    } else if (grossSalary <= 59999) {
        nhifContribution = 1200;
    } else if (grossSalary <= 69999) {
        nhifContribution = 1300;
    } else if (grossSalary <= 79999) {
        nhifContribution = 1400;
    } else if (grossSalary <= 89999) {
        nhifContribution = 1500;
    } else if (grossSalary <= 99999) {
        nhifContribution = 1600;
    } else {
        nhifContribution = 1700;
    }

    return nhifContribution;
}

// 3. Main Program Execution
let basicInput = Number(prompt("Enter basic salary (KES)"));
let benefitsInput = Number(prompt("Enter benefits (KES)"));

// Call the functions (Arguments are passed here)
let grossSalary = calculateGrossSalary(basicInput, benefitsInput);
let nhifAmount = calculateNHIF(grossSalary);

// 4. Display Results
console.log("Gross Salary: KES " + grossSalary);
console.log("NHIF Contribution: KES " + nhifAmount);

// Continue with the program above, then use  the gross salary to find the NSSF. 
// To find the Kenya NSSF Rate  using 6% of the Gross Salary. BUT ONLY A MINIMUM OF 18,000 Gross Salary CAN BE USED IN NSSF. 
// 5. Function to calculate NSSF contribution
function calculateNSSF(grossSalary) {
    let nssfContribution;   
    if (grossSalary < 18000) {
        nssfContribution = grossSalary * 0.06;
    } else {
        nssfContribution = 18000 * 0.06;
    }   
    return nssfContribution;
}           
// Call the NSSF function
let nssfAmount = calculateNSSF(grossSalary);    
// Display NSSF Contribution
console.log("NSSF Contribution: KES " + nssfAmount);    

// Continue with the same program and calculate an individual’s NHDF using:
//  i.e NHDF = gross_salary *  0.015
// 6. Function to calculate NHDF contribution
function calculateNHDF(grossSalary) {
    return grossSalary * 0.015;
}
// Call the NHDF function
let nhdfAmount = calculateNHDF(grossSalary);
// Display NHDF Contribution
console.log("NHDF Contribution: KES " + nhdfAmount);    

// Calculate the taxable income.
// i.e taxable_income = gross salary - (NSSF + NHDF + NHIF) 
// 7. Function to calculate taxable income
function calculateTaxableIncome(grossSalary, nssf, nhdf, nhif) {
    return grossSalary - (nssf + nhdf + nhif);
}
// Call the taxable income function
let taxableIncome = calculateTaxableIncome(grossSalary, nssfAmount, nhdfAmount, nhifAmount);
// Display Taxable Income
console.log("Taxable Income: KES " + taxableIncome);

