const github = "https://github.com/21Seta";
const framework = github + "/FinalPaidWork";
export const projectIcons = [
  "code",
  "store",
  "manual",
  "api",
  "bug",
  "web",
  "folder",
] as const;
export type Project = {
  id: string;
  title: string;
  field: string;
  approach: string;
  summary: string;
  tools: string[];
  checks: string[];
  links: { url: string; label: string }[];
  icon: (typeof projectIcons)[number];
  hidden: boolean;
};
export type WorkList = { items: Project[]; revision: number };

export const initialProjects: Project[] = [
  {
    id: "store",
    icon: "store",
    hidden: false,
    title: "Veli Store",
    field: "Shopping cart and wishlist automation",
    summary:
      "Automated browser tests for shopping on Veli Store, from finding a product to removing it from the cart.",
    tools: ["Java", "Selenium", "TestNG"],
    approach:
      "I split the storefront into page objects for sign-in, the home page, the wishlist, vouchers and the cart. That keeps browser actions in one place and makes each test read like a shopping trip.",
    checks: [
      "Sign in, search for a product and sign out.",
      "Save an item to the wishlist and add a voucher to the cart.",
      "Add a product to the cart, then remove it and check the result.",
    ],
    links: [
      {
        url: framework + "/tree/master/src/test/java/ge/store/veli",
        label: "Explore the tests",
      },
    ],
  },
  {
    id: "manual",
    icon: "manual",
    hidden: false,
    title: "Eden.ge",
    field: "Manual testing and defect reporting",
    summary:
      "A manual QA project with a test plan, a decision table, individual test cases and bug reports.",
    tools: ["Test planning", "Excel", "Bug reporting"],
    approach:
      "I organized my testing for Eden.ge around a written plan. I used a decision table to lay out combinations of conditions, then documented test cases and the issues I found.",
    checks: [
      "A test plan defining the scope of the review.",
      "A decision table and a spreadsheet of test cases.",
      "A separate report documenting bugs found during testing.",
    ],
    links: [
      { url: github + "/ManualFinalPaidWork", label: "View the documents" },
    ],
  },
  {
    id: "api",
    icon: "api",
    hidden: false,
    title: "Store API",
    field: "Product and account API tests",
    summary:
      "Tests for a sample store API that cover product filters, account validation and authentication.",
    tools: ["REST Assured", "Java", "TestNG"],
    approach:
      "I used REST Assured to test the store API directly. This suite runs separately from the browser tests, so I can check how the service handles valid requests and bad input without opening the storefront.",
    checks: [
      "Filter products by price and request an unknown product ID.",
      "Try creating a product with an invalid price.",
      "Check profile access after sign-in and try registering with an invalid or missing email.",
    ],
    links: [
      {
        url:
          framework +
          "/blob/master/src/test/java/ge/store/veli/Api/ApiTest.java",
        label: "View the test code",
      },
    ],
  },
];
