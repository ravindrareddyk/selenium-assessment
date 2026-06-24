import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "E-Commerce Checkout Flow Tester",
    level: "Beginner",
    duration: "3–4 hours",
    site: "https://www.saucedemo.com",
    skills: ["Locators", "Form Filling", "Assertions", "Navigation"],
    color: "#22c55e",
    badge: "L1",
    objective:
      "Automate the full purchase journey on a demo e-commerce site — login → add items → checkout → verify order confirmation.",
    steps: [
      {
        title: "Project Setup",
        instructions: [
          "Create a Maven project in IntelliJ IDEA: File → New → Project → Maven",
          "Add these dependencies to pom.xml:\n  - selenium-java (4.x)\n  - testng (7.x)\n  - webdrivermanager (5.x)",
          "Run `mvn clean install` to download dependencies",
          "Create folder structure: src/test/java/tests/ and src/test/java/pages/",
        ],
      },
      {
        title: "Write Login Test",
        instructions: [
          "Open https://www.saucedemo.com in Chrome manually to study the page",
          "Right-click on username field → Inspect → copy the id attribute",
          "Create LoginPage.java with methods: enterUsername(), enterPassword(), clickLogin()",
          "Use driver.findElement(By.id(\"user-name\")) for username field",
          "Use driver.findElement(By.id(\"password\")) for password field",
          "Use driver.findElement(By.id(\"login-button\")) for the login button",
          "In your test class, call loginPage.login(\"standard_user\", \"secret_sauce\")",
          "Assert: assertTrue(driver.getCurrentUrl().contains(\"inventory\"))",
        ],
      },
      {
        title: "Add Items to Cart",
        instructions: [
          "On the inventory page, inspect any 'Add to cart' button → note the id pattern",
          "Write addToCart(String productName) method in InventoryPage.java",
          "Use By.xpath(\"//div[text()='\" + productName + \"']/ancestor::div[@class='inventory_item']//button\") as the locator strategy",
          "Click the cart icon and assert the badge shows the correct item count",
          "Use By.className(\"shopping_cart_badge\") to find the count badge",
        ],
      },
      {
        title: "Complete Checkout",
        instructions: [
          "Navigate to cart → click 'Checkout' button",
          "Fill first name, last name, zip code fields using sendKeys()",
          "Click 'Continue' → verify item summary page loads",
          "Assert item name and price appear correctly on summary page",
          "Click 'Finish' → assert 'Thank you for your order!' text is visible",
          "Use By.className(\"complete-header\") and getText() for the final assertion",
        ],
      },
      {
        title: "Run & Verify",
        instructions: [
          "Create testng.xml file pointing to your test class",
          "Right-click testng.xml → Run → watch Chrome open and automate",
          "All 3 test methods should show green (PASS) in the TestNG report",
          "Take a screenshot on failure: add TakesScreenshot in your @AfterMethod",
        ],
      },
    ],
    deliverable:
      "5 passing TestNG tests covering login, cart, and order confirmation with screenshots on failure.",
  },
  {
    id: 2,
    title: "Flight Search & Filter Automation",
    level: "Intermediate",
    duration: "5–7 hours",
    site: "https://www.blazedemo.com",
    skills: ["Dropdowns", "Dynamic Waits", "Data-Driven Testing", "Excel/CSV"],
    color: "#3b82f6",
    badge: "L2",
    objective:
      "Automate searching for flights between multiple city pairs using data from a CSV file, and validate results dynamically.",
    steps: [
      {
        title: "Setup & Data File",
        instructions: [
          "Reuse your Maven project or create a new one",
          "Add Apache POI dependency to pom.xml for Excel reading (or use OpenCSV for CSV)",
          "Create testdata/flights.csv with columns: FromCity, ToCity, ExpectedResult",
          "Add 5 rows like: Boston,London,true | Portland,Berlin,true | etc.",
          "Create a utility class ExcelUtils.java with a method readCSV(String filePath)",
        ],
      },
      {
        title: "Handle Select Dropdowns",
        instructions: [
          "Open https://www.blazedemo.com — study the 'From' and 'To' dropdowns",
          "Inspect a dropdown → note it is a <select> HTML element",
          "Import org.openqa.selenium.support.ui.Select in your Java class",
          "Use: Select fromDropdown = new Select(driver.findElement(By.name(\"fromPort\")))",
          "Then: fromDropdown.selectByVisibleText(\"Boston\")",
          "Do the same for the destination dropdown",
          "Click 'Find Flights' button",
        ],
      },
      {
        title: "Apply Explicit Waits",
        instructions: [
          "The results page loads dynamically — never use Thread.sleep()",
          "Import WebDriverWait and ExpectedConditions classes",
          "Use: WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10))",
          "Wait for results table: wait.until(ExpectedConditions.visibilityOfElementLocated(By.className(\"table\")))",
          "Then count rows: driver.findElements(By.cssSelector(\"table tbody tr\")).size()",
          "Assert row count is greater than 0",
        ],
      },
      {
        title: "Data-Driven Test with @DataProvider",
        instructions: [
          "Create a @DataProvider method that reads your CSV file row by row",
          "Return Object[][] — each row becomes one test run",
          "Annotate your test method: @Test(dataProvider = \"flightData\")",
          "The test method signature: public void searchFlight(String from, String to, String expected)",
          "Run the test — TestNG will automatically run it once per CSV row",
          "Verify the test report shows 5 separate test executions",
        ],
      },
      {
        title: "Select a Flight & Confirm",
        instructions: [
          "After search results appear, click 'Choose This Flight' on the first result",
          "Fill in passenger details on the next form",
          "Click 'Purchase' and assert confirmation message appears",
          "Capture the confirmation number text using getText() and print it to console",
        ],
      },
    ],
    deliverable:
      "Data-driven TestNG suite running 5 flight searches from CSV, with explicit waits and a booking confirmation assertion.",
  },
  {
    id: 3,
    title: "Banking App Full Regression Suite",
    level: "Advanced",
    duration: "8–12 hours",
    site: "https://www.demo.guru99.com/V4",
    skills: ["Page Object Model", "Framework Design", "Extent Reports", "CI-Ready"],
    color: "#a855f7",
    badge: "L3",
    objective:
      "Build a production-style POM framework for a banking demo app covering: login, new customer creation, account operations, and fund transfer.",
    steps: [
      {
        title: "Framework Architecture",
        instructions: [
          "Create the following package structure in src/test/java/:",
          "  pages/ — one class per page (LoginPage, NewCustomerPage, etc.)",
          "  tests/ — test classes, one per feature",
          "  utils/ — BaseTest.java, ConfigReader.java, ExtentReportManager.java",
          "  testdata/ — config.properties file with URL, browser, credentials",
          "Create config.properties: url=https://demo.guru99.com/V4/ | browser=chrome | username=mngr... | password=...",
          "Register on the site to get your own credentials (takes 2 minutes)",
        ],
      },
      {
        title: "BaseTest & Config Reader",
        instructions: [
          "Create ConfigReader.java that loads config.properties using Properties class",
          "Create BaseTest.java with @BeforeClass: initialize WebDriver based on config browser value",
          "Use WebDriverManager.chromedriver().setup() for driver setup",
          "Add @AfterClass in BaseTest: driver.quit()",
          "All test classes must extend BaseTest so they share setup/teardown",
          "Make driver a protected static field in BaseTest so all pages can access it",
        ],
      },
      {
        title: "Build Page Object Classes",
        instructions: [
          "LoginPage.java: fields for userId and password inputs, login button. Methods: login(String user, String pass)",
          "NewCustomerPage.java: fields for all form inputs. Method: fillCustomerForm(Customer c) where Customer is a POJO",
          "Use @FindBy annotation with PageFactory.initElements(driver, this) in each page constructor",
          "Example: @FindBy(name=\"uid\") WebElement userId; in LoginPage",
          "AccountPage.java: method getAccountBalance(String accountNo) — navigates to balance enquiry and returns the balance text",
          "FundTransferPage.java: method transferFunds(String fromAcc, String toAcc, String amount)",
        ],
      },
      {
        title: "Write Test Cases",
        instructions: [
          "LoginTest.java: TC01_ValidLogin, TC02_InvalidLogin (expect error message), TC03_BlankLogin",
          "NewCustomerTest.java: TC01_CreateCustomer — fill all fields, submit, capture customer ID from success message",
          "AccountTest.java: TC01_DepositFunds, TC02_WithdrawFunds, TC03_CheckBalance",
          "FundTransferTest.java: TC01_TransferAndVerifyBothAccounts — transfer and assert debit+credit",
          "Use Assert.assertEquals() and Assert.assertTrue() for all verifications",
        ],
      },
      {
        title: "Add Extent Reports",
        instructions: [
          "Add ExtentReports dependency (com.aventstack:extentreports:5.x) in pom.xml",
          "Create ExtentReportManager.java with a singleton ExtentReports instance",
          "In BaseTest @BeforeMethod: create ExtentTest node = extent.createTest(method.getName())",
          "In @AfterMethod: if test passed → test.pass(\"PASSED\") else test.fail(result.getThrowable())",
          "On failure, take a screenshot and attach it: test.addScreenCaptureFromPath(screenshotPath)",
          "In @AfterSuite: extent.flush() to write the HTML report to test-output/ExtentReport.html",
        ],
      },
      {
        title: "TestNG Suite XML & Run",
        instructions: [
          "Create testng.xml that lists all test classes in order: LoginTest → NewCustomerTest → AccountTest → FundTransferTest",
          "Add <parameter name=\"browser\" value=\"chrome\"/> for cross-browser readiness",
          "Run: mvn test -DsuiteXmlFile=testng.xml",
          "Open test-output/ExtentReport.html in a browser — verify dashboard with pass/fail charts",
          "Commit all code to a GitHub repository with a README explaining how to run",
        ],
      },
    ],
    deliverable:
      "Full POM-based Maven project on GitHub with 10+ tests, Extent HTML report with screenshots, and a README with run instructions.",
  },
];

const levelColors = {
  Beginner: "#22c55e",
  Intermediate: "#3b82f6",
  Advanced: "#a855f7",
};

export default function App() {
  const [selected, setSelected] = useState(null);
  const [openStep, setOpenStep] = useState(null);

  const project = projects.find((p) => p.id === selected);

  return (
    <div style={{ fontFamily: "'Inter', 'Segoe UI', sans-serif", background: "#0f1117", minHeight: "100vh", color: "#e2e8f0" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid #1e2535", padding: "28px 32px 24px", background: "#0a0d13" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#f97316", boxShadow: "0 0 8px #f97316" }} />
            <span style={{ fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: "#64748b", fontWeight: 600 }}>Trainee Assessment</span>
          </div>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 700, color: "#f1f5f9", letterSpacing: "-0.02em" }}>
            Selenium Java — Real World Projects
          </h1>
          <p style={{ margin: "8px 0 0", color: "#64748b", fontSize: 14 }}>
            3 projects · Beginner to Advanced · Step-by-step instructions
          </p>
        </div>
      </div>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "28px 32px" }}>
        {/* Project Cards */}
        {!selected && (
          <>
            <p style={{ color: "#94a3b8", fontSize: 14, marginBottom: 20 }}>
              Select a project to see the full task breakdown with instructions.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {projects.map((p) => (
                <button
                  key={p.id}
                  onClick={() => { setSelected(p.id); setOpenStep(0); }}
                  style={{
                    background: "#131720",
                    border: `1px solid #1e2535`,
                    borderLeft: `4px solid ${p.color}`,
                    borderRadius: 10,
                    padding: "20px 24px",
                    cursor: "pointer",
                    textAlign: "left",
                    color: "#e2e8f0",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "#1a2030"}
                  onMouseLeave={e => e.currentTarget.style.background = "#131720"}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                      <div style={{
                        width: 40, height: 40, borderRadius: 8, background: p.color + "22",
                        border: `1px solid ${p.color}44`, display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 13, fontWeight: 700, color: p.color, letterSpacing: "0.04em", flexShrink: 0
                      }}>
                        {p.badge}
                      </div>
                      <div>
                        <div style={{ fontSize: 16, fontWeight: 600, color: "#f1f5f9", marginBottom: 4 }}>{p.title}</div>
                        <div style={{ fontSize: 13, color: "#64748b" }}>{p.site}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 16 }}>
                      <div style={{ display: "inline-block", padding: "3px 10px", borderRadius: 20, background: p.color + "22", color: p.color, fontSize: 12, fontWeight: 600, marginBottom: 6 }}>
                        {p.level}
                      </div>
                      <div style={{ fontSize: 12, color: "#64748b" }}>{p.duration}</div>
                    </div>
                  </div>
                  <p style={{ margin: "14px 0 14px 54px", fontSize: 13, color: "#94a3b8", lineHeight: 1.6 }}>{p.objective}</p>
                  <div style={{ marginLeft: 54, display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {p.skills.map(s => (
                      <span key={s} style={{ padding: "3px 10px", borderRadius: 6, background: "#1e2535", color: "#94a3b8", fontSize: 12 }}>{s}</span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {/* Project Detail */}
        {selected && project && (
          <div>
            {/* Back */}
            <button
              onClick={() => { setSelected(null); setOpenStep(null); }}
              style={{ background: "none", border: "1px solid #1e2535", color: "#94a3b8", cursor: "pointer", borderRadius: 6, padding: "6px 14px", fontSize: 13, marginBottom: 24, display: "flex", alignItems: "center", gap: 6 }}
            >
              ← All Projects
            </button>

            {/* Header */}
            <div style={{ borderLeft: `4px solid ${project.color}`, paddingLeft: 20, marginBottom: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                <span style={{ padding: "3px 10px", borderRadius: 20, background: project.color + "22", color: project.color, fontSize: 12, fontWeight: 600 }}>{project.level}</span>
                <span style={{ color: "#64748b", fontSize: 13 }}>{project.duration}</span>
              </div>
              <h2 style={{ margin: "0 0 6px", fontSize: 22, fontWeight: 700, color: "#f1f5f9" }}>{project.title}</h2>
              <p style={{ margin: 0, color: "#94a3b8", fontSize: 14 }}>Site: <a href={project.site} target="_blank" rel="noreferrer" style={{ color: project.color, textDecoration: "none" }}>{project.site}</a></p>
            </div>

            {/* Objective */}
            <div style={{ background: "#131720", border: "1px solid #1e2535", borderRadius: 8, padding: "16px 20px", marginBottom: 24 }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "#64748b", fontWeight: 600, marginBottom: 6 }}>Objective</div>
              <p style={{ margin: 0, color: "#cbd5e1", fontSize: 14, lineHeight: 1.7 }}>{project.objective}</p>
            </div>

            {/* Steps */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: "#64748b", fontWeight: 600, marginBottom: 14 }}>Step-by-Step Tasks</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {project.steps.map((step, i) => (
                  <div key={i} style={{ border: "1px solid #1e2535", borderRadius: 8, overflow: "hidden" }}>
                    <button
                      onClick={() => setOpenStep(openStep === i ? null : i)}
                      style={{
                        width: "100%", padding: "14px 18px", background: openStep === i ? "#1a2030" : "#131720",
                        border: "none", cursor: "pointer", display: "flex", justifyContent: "space-between",
                        alignItems: "center", color: "#e2e8f0", textAlign: "left"
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <div style={{
                          width: 26, height: 26, borderRadius: "50%", background: openStep === i ? project.color + "33" : "#1e2535",
                          border: `1px solid ${openStep === i ? project.color : "#2d3748"}`,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 12, fontWeight: 700, color: openStep === i ? project.color : "#64748b", flexShrink: 0
                        }}>
                          {i + 1}
                        </div>
                        <span style={{ fontSize: 14, fontWeight: 500, color: openStep === i ? "#f1f5f9" : "#cbd5e1" }}>
                          {step.title}
                        </span>
                      </div>
                      <span style={{ color: "#64748b", fontSize: 16 }}>{openStep === i ? "−" : "+"}</span>
                    </button>

                    {openStep === i && (
                      <div style={{ padding: "4px 18px 18px 18px", background: "#0f1117" }}>
                        <div style={{ borderLeft: `2px solid ${project.color}33`, paddingLeft: 16, marginTop: 10 }}>
                          {step.instructions.map((instr, j) => (
                            <div key={j} style={{ display: "flex", gap: 12, marginBottom: 10 }}>
                              <div style={{ width: 20, height: 20, borderRadius: 4, background: "#1e2535", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, color: "#64748b", flexShrink: 0, marginTop: 2 }}>
                                {j + 1}
                              </div>
                              <div style={{ fontSize: 13, color: "#94a3b8", lineHeight: 1.7, whiteSpace: "pre-wrap" }}>
                                {instr.split(/(`[^`]+`)/).map((part, k) =>
                                  part.startsWith("`") && part.endsWith("`")
                                    ? <code key={k} style={{ background: "#1e2535", color: "#7dd3fc", padding: "1px 6px", borderRadius: 4, fontSize: 12, fontFamily: "monospace" }}>{part.slice(1, -1)}</code>
                                    : part
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Deliverable */}
            <div style={{ background: project.color + "11", border: `1px solid ${project.color}33`, borderRadius: 8, padding: "16px 20px" }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.1em", color: project.color, fontWeight: 600, marginBottom: 6 }}>✓ Deliverable</div>
              <p style={{ margin: 0, color: "#cbd5e1", fontSize: 13, lineHeight: 1.7 }}>{project.deliverable}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
