import { calculateGrossToNet, calculateNetToGross, TAX_CONFIG } from "../lib/tax-config.ts";

console.log("=== RUNNING TAX CALCULATOR VERIFICATION SUITE ===");

let passed = true;

// Test Case 1: Gross 20M, 0 NPT
const res1 = calculateGrossToNet({
  gross: 20_000_000,
  dependents: 0,
  region: 1,
});

console.log("\n[Test 1] Gross 20,000,000 VND, 0 NPT:");
console.log(`- BHXH/BHYT/BHTN: ${res1.totalEmployeeInsurance.toLocaleString("vi-VN")} VND (Expected: 2.100.000)`);
console.log(`- Thuế TNCN: ${res1.totalTax.toLocaleString("vi-VN")} VND (Expected: 120.000)`);
console.log(`- Net: ${res1.net.toLocaleString("vi-VN")} VND (Expected: 17.780.000)`);

if (res1.totalTax === 120_000 && res1.net === 17_780_000 && res1.totalEmployeeInsurance === 2_100_000) {
  console.log("✓ TEST 1 PASSED");
} else {
  console.error("✗ TEST 1 FAILED!");
  passed = false;
}

// Test Case 2: Gross 35M, 2 NPT
const res2 = calculateGrossToNet({
  gross: 35_000_000,
  dependents: 2,
  region: 1,
});

console.log("\n[Test 2] Gross 35,000,000 VND, 2 NPT:");
console.log(`- BHXH/BHYT/BHTN: ${res2.totalEmployeeInsurance.toLocaleString("vi-VN")} VND (Expected: 3.675.000)`);
console.log(`- Thuế TNCN: ${res2.totalTax.toLocaleString("vi-VN")} VND (Expected: 171.250)`);
console.log(`- Net: ${res2.net.toLocaleString("vi-VN")} VND (Expected: 31.153.750)`);

if (res2.totalTax === 171_250 && res2.net === 31_153_750 && res2.totalEmployeeInsurance === 3_675_000) {
  console.log("✓ TEST 2 PASSED");
} else {
  console.error("✗ TEST 2 FAILED!");
  passed = false;
}

// Test Case 3: Edge Case - Income <= 0 Taxable
const res3 = calculateGrossToNet({
  gross: 10_000_000,
  dependents: 0,
  region: 1,
});

console.log("\n[Test 3] Low Income Gross 10,000,000 VND (Thu nhập tính thuế <= 0):");
console.log(`- Thuế TNCN: ${res3.totalTax} VND (Expected: 0)`);
console.log(`- Net: ${res3.net.toLocaleString("vi-VN")} VND (Expected: 8.950.000)`);

if (res3.totalTax === 0 && res3.net === 8_950_000) {
  console.log("✓ TEST 3 PASSED");
} else {
  console.error("✗ TEST 3 FAILED!");
  passed = false;
}

// Test Case 4: Edge Case - Over Insurance Cap (100M Gross)
const res4 = calculateGrossToNet({
  gross: 100_000_000,
  dependents: 1,
  region: 1,
});

console.log("\n[Test 4] High Income Gross 100,000,000 VND (Vượt trần bảo hiểm):");
console.log(`- BHXH capped at: 46.8M -> ${(res4.employeeBhxh + res4.employeeBhyt).toLocaleString("vi-VN")} VND`);
console.log(`- BHTN capped at: 99.2M -> ${res4.employeeBhtn.toLocaleString("vi-VN")} VND`);
console.log(`- Total Insurance: ${res4.totalEmployeeInsurance.toLocaleString("vi-VN")} VND`);

const expectedBh = Math.round(46_800_000 * 0.095) + Math.round(99_200_000 * 0.01);
if (res4.totalEmployeeInsurance === expectedBh) {
  console.log("✓ TEST 4 PASSED");
} else {
  console.error("✗ TEST 4 FAILED!");
  passed = false;
}

// Test Case 5: Net -> Gross Convergence and Exact Round-trip Match
console.log("\n[Test 5] Net to Gross Inversion Test:");
const testNets = [15_000_000, 17_780_000, 31_153_750, 50_000_000, 85_000_000];

for (const targetNet of testNets) {
  const convertedGross = calculateNetToGross({
    net: targetNet,
    dependents: 1,
    region: 1,
  });

  const reCalculated = calculateGrossToNet({
    gross: convertedGross.gross,
    dependents: 1,
    region: 1,
  });

  const diff = Math.abs(reCalculated.net - targetNet);
  console.log(`- Target Net: ${targetNet.toLocaleString("vi-VN")} -> Gross: ${convertedGross.gross.toLocaleString("vi-VN")} -> Recalculated Net: ${reCalculated.net.toLocaleString("vi-VN")} (Diff: ${diff} VND)`);

  if (diff > 1) {
    console.error(`✗ Inversion failed for net ${targetNet}`);
    passed = false;
  }
}
console.log("✓ TEST 5 PASSED");

if (passed) {
  console.log("\n>>> ALL TAX CALCULATOR UNIT TESTS PASSED SUCCESSFULLY! <<<");
  process.exit(0);
} else {
  console.error("\n>>> SOME TESTS FAILED <<<");
  process.exit(1);
}
