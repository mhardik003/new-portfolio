/**
 * Plain-language meanings for the abbreviations in the personal finance book,
 * looked up by `<Term>` (`src/components/Term.jsx`).
 *
 * Keep rates, limits, dates and section numbers out of here: they change, and
 * the chapters are where they get checked.
 *
 * `APY` has two senses in the book. The bare key is the interest-rate one; the
 * pension scheme is `<Term id="APY_PENSION">APY</Term>`.
 */
export const glossary = {
  AIS: {
    name: 'Annual Information Statement',
    meaning:
      "The tax department's list of your income and big transactions. Check it before you file your return.",
  },
  AMC: {
    name: 'Asset Management Company',
    meaning: 'The company that runs the mutual funds you invest in.',
  },
  AMFI: {
    name: 'Association of Mutual Funds in India',
    meaning:
      'The mutual fund industry body, handy for looking up fund prices and registered distributors.',
  },
  APR: {
    name: 'Annual Percentage Rate',
    meaning:
      'The yearly interest rate before compounding, so it can understate what a loan really costs you.',
  },
  APY: {
    name: 'Annual Percentage Yield',
    meaning:
      'The yearly rate after compounding: what you actually earn on savings or pay on debt.',
  },
  APY_PENSION: {
    name: 'Atal Pension Yojana',
    meaning:
      'A government scheme that pays a small guaranteed pension, aimed mainly at workers without a formal one.',
  },
  CAGR: {
    name: 'Compound Annual Growth Rate',
    meaning:
      'The steady yearly growth rate that would take an investment from its starting value to its ending value.',
  },
  CIBIL: {
    name: 'TransUnion CIBIL',
    meaning:
      'The credit bureau whose score lenders often check before giving you a loan or a card.',
  },
  CPI: {
    name: 'Consumer Price Index',
    meaning:
      'The usual measure of inflation: how much everyday goods and services now cost compared with before.',
  },
  CRA: {
    name: 'Central Recordkeeping Agency',
    meaning:
      'The company that keeps your NPS account records and runs the portal where you manage them.',
  },
  CTC: {
    name: 'Cost To Company',
    meaning:
      'Everything your employer spends on you in a year, which is always more than what reaches your bank.',
  },
  DA: {
    name: 'Dearness Allowance',
    meaning:
      'A part of pay that rises with inflation, found mostly in government and public sector jobs.',
  },
  DICGC: {
    name: 'Deposit Insurance and Credit Guarantee Corporation',
    meaning:
      'The RBI-owned body that insures your bank deposits, up to a limit, if your bank fails.',
  },
  DPIIT: {
    name: 'Department for Promotion of Industry and Internal Trade',
    meaning:
      'The government department that recognises start-ups, which can affect how your stock options are taxed.',
  },
  EBLR: {
    name: 'External Benchmark Lending Rate',
    meaning:
      "A loan rate tied to an outside benchmark, usually the RBI's repo rate, so your interest moves with it.",
  },
  EDLI: {
    name: "Employees' Deposit Linked Insurance",
    meaning:
      'Life cover that comes with your EPF account and is paid for by your employer.',
  },
  EEE: {
    name: 'Exempt-Exempt-Exempt',
    meaning:
      'Tax-free at all three stages: when you put money in, while it grows, and when you take it out.',
  },
  EET: {
    name: 'Exempt-Exempt-Taxed',
    meaning:
      'Tax-free going in and while it grows, but taxed when you take the money out.',
  },
  ELSS: {
    name: 'Equity Linked Savings Scheme',
    meaning:
      'A stock mutual fund that locks your money in for a while. It saves tax only in the old regime.',
  },
  EMI: {
    name: 'Equated Monthly Instalment',
    meaning:
      'The fixed amount you pay on a loan each month, part interest and part principal.',
  },
  EPF: {
    name: "Employees' Provident Fund",
    meaning:
      'Retirement savings cut from your salary every month, with your employer adding money too.',
  },
  EPFO: {
    name: "Employees' Provident Fund Organisation",
    meaning:
      'The government body that runs your provident fund and the pension linked to it.',
  },
  EPS: {
    name: "Employees' Pension Scheme",
    meaning:
      "A monthly pension after retirement, funded from part of your employer's provident fund contribution.",
  },
  ESOP: {
    name: 'Employee Stock Option Plan',
    meaning:
      'The right to buy shares in your company later at a price fixed in advance.',
  },
  ESPP: {
    name: 'Employee Stock Purchase Plan',
    meaning:
      "A way to buy your employer's shares through salary deductions, usually at a discount.",
  },
  ETF: {
    name: 'Exchange Traded Fund',
    meaning:
      'A fund you buy and sell on the stock exchange like a share, usually tracking an index or gold.',
  },
  FD: {
    name: 'Fixed Deposit',
    meaning:
      'Money you leave with a bank for a set period at an interest rate fixed on day one.',
  },
  FEMA: {
    name: 'Foreign Exchange Management Act',
    meaning:
      'The law on moving money in and out of India, and on holding assets abroad.',
  },
  FMV: {
    name: 'Fair Market Value',
    meaning:
      'What an asset would sell for on a given day, often used to work out tax on your company shares.',
  },
  FOIR: {
    name: 'Fixed Obligation to Income Ratio',
    meaning:
      'The share of your income already going to EMIs and other fixed dues, which lenders check before approving loans.',
  },
  GCC: {
    name: 'Global Capability Centre',
    meaning:
      "A multinational's own office in India doing work for the parent company, often paying partly in its shares.",
  },
  GMC: {
    name: 'Group Medical Coverage',
    meaning:
      'The health insurance your employer gives you, which normally ends when you leave the job.',
  },
  GPA: {
    name: 'Group Personal Accident',
    meaning:
      'Cover from your employer that pays out if an accident kills or disables you.',
  },
  GST: {
    name: 'Goods and Services Tax',
    meaning:
      'The tax added to most things you buy, including many fees charged by banks and brokers.',
  },
  GTLI: {
    name: 'Group Term Life Insurance',
    meaning:
      'Life cover from your employer that pays your family if you die while working there.',
  },
  HRA: {
    name: 'House Rent Allowance',
    meaning:
      'A part of your salary meant for rent. Partly tax-free if you pay rent, but only in the old tax regime.',
  },
  HUF: {
    name: 'Hindu Undivided Family',
    meaning:
      'A family unit that the tax law treats as a separate taxpayer with its own PAN.',
  },
  IRDAI: {
    name: 'Insurance Regulatory and Development Authority of India',
    meaning:
      'The insurance regulator, and where you can take a complaint your insurer will not resolve.',
  },
  ITR: {
    name: 'Income Tax Return',
    meaning:
      'The form you file each year to report your income, settle any tax due and claim refunds.',
  },
  KVP: {
    name: 'Kisan Vikas Patra',
    meaning:
      'A post office certificate, open to anyone, that doubles your money over a fixed period.',
  },
  KYC: {
    name: 'Know Your Customer',
    meaning:
      'The identity and address check you complete before opening a bank, broker or mutual fund account.',
  },
  LRS: {
    name: 'Liberalised Remittance Scheme',
    meaning:
      'The RBI rules that let you send money abroad each year, for investing, travel or study.',
  },
  LTA: {
    name: 'Leave Travel Allowance',
    meaning:
      'A salary component for trips within India. Tax-free against real tickets, but only in the old tax regime.',
  },
  LTCG: {
    name: 'Long-Term Capital Gains',
    meaning:
      'Profit from selling something you held long enough to qualify for long-term tax treatment.',
  },
  LTV: {
    name: 'Loan To Value',
    meaning:
      "How much a lender will give you as a share of the asset's value; the rest is your down payment.",
  },
  NAV: {
    name: 'Net Asset Value',
    meaning:
      'The price of one mutual fund unit. A low NAV does not mean the fund is cheap.',
  },
  NBFC: {
    name: 'Non-Banking Financial Company',
    meaning:
      'A company that lends money like a bank does but is not one, such as many loan apps.',
  },
  NPS: {
    name: 'National Pension System',
    meaning:
      'A low-cost retirement account invested in shares and bonds, mostly locked until you retire.',
  },
  NRI: {
    name: 'Non-Resident Indian',
    meaning:
      'An Indian citizen living abroad, who follows different rules for tax, bank accounts and investments.',
  },
  NSC: {
    name: 'National Savings Certificate',
    meaning:
      'A post office savings certificate with a fixed term and a government-backed fixed return.',
  },
  PAN: {
    name: 'Permanent Account Number',
    meaning:
      'Your tax ID, which links your salary, investments and large transactions to you.',
  },
  PED: {
    name: 'Pre-Existing Disease',
    meaning:
      'A condition you had before buying health insurance, usually covered only after a waiting period.',
  },
  PF: {
    name: 'Provident Fund',
    meaning:
      'Everyday shorthand for the retirement savings cut from your salary, usually meaning EPF.',
  },
  PFRDA: {
    name: 'Pension Fund Regulatory and Development Authority',
    meaning: 'The regulator that sets the rules for NPS and watches over it.',
  },
  POMIS: {
    name: 'Post Office Monthly Income Scheme',
    meaning:
      'A post office deposit that pays you interest every month and returns your money at the end.',
  },
  PPF: {
    name: 'Public Provident Fund',
    meaning:
      'A government-backed long-term savings account anyone resident in India can open, with tax-free interest.',
  },
  PRAN: {
    name: 'Permanent Retirement Account Number',
    meaning:
      'Your NPS account number, which stays the same when you change jobs.',
  },
  PRI: {
    name: 'Price Return Index',
    meaning:
      'An index that counts only share price changes and ignores dividends, so it understates real returns.',
  },
  PSU: {
    name: 'Public Sector Undertaking',
    meaning:
      'A company mostly owned by the government, whose bonds and shares you can often invest in.',
  },
  RBI: {
    name: 'Reserve Bank of India',
    meaning:
      "India's central bank, which regulates banks and sets the rate that influences your loans and deposits.",
  },
  REIT: {
    name: 'Real Estate Investment Trust',
    meaning:
      'A way to own a slice of rented property, mostly offices, by buying units on the stock exchange.',
  },
  RERA: {
    name: 'Real Estate (Regulation and Development) Act',
    meaning:
      'The law protecting home buyers. Projects register with a state authority you can also complain to.',
  },
  RIA: {
    name: 'Registered Investment Adviser',
    meaning:
      'A SEBI-registered adviser who is paid by you, not by commissions, and must put your interests first.',
  },
  RSU: {
    name: 'Restricted Stock Unit',
    meaning:
      'Company shares promised to you that become yours over time, and are taxed like salary when they do.',
  },
  SCSS: {
    name: 'Senior Citizen Savings Scheme',
    meaning:
      'A government-backed deposit for older people that pays regular interest, useful for retired parents.',
  },
  SEBI: {
    name: 'Securities and Exchange Board of India',
    meaning:
      'The regulator for stock markets, mutual funds, brokers and investment advisers.',
  },
  SGB: {
    name: 'Sovereign Gold Bond',
    meaning:
      'A government bond whose value follows the gold price and which also pays you some interest.',
  },
  SIP: {
    name: 'Systematic Investment Plan',
    meaning:
      'An automatic, regular investment into a mutual fund, usually monthly just after payday.',
  },
  SSY: {
    name: 'Sukanya Samriddhi Yojana',
    meaning:
      "A government savings account for a young daughter's education or marriage, with tax-free interest.",
  },
  STCG: {
    name: 'Short-Term Capital Gains',
    meaning:
      'Profit from selling something you held only briefly, often taxed more heavily than a long-term gain.',
  },
  STP: {
    name: 'Systematic Transfer Plan',
    meaning:
      'Moves money from one mutual fund to another in regular steps, handy for investing a lump sum gradually.',
  },
  STT: {
    name: 'Securities Transaction Tax',
    meaning:
      'A small tax taken automatically when you trade shares or equity funds on the exchange.',
  },
  SWP: {
    name: 'Systematic Withdrawal Plan',
    meaning:
      'Pays you a regular amount out of your mutual fund, like giving yourself a salary.',
  },
  TCS: {
    name: 'Tax Collected at Source',
    meaning:
      'Tax a seller or bank collects upfront, for example when you send money abroad. You can claim credit for it.',
  },
  TDS: {
    name: 'Tax Deducted at Source',
    meaning:
      'Tax cut before money reaches you, such as from your salary, and credited against your final bill.',
  },
  TER: {
    name: 'Total Expense Ratio',
    meaning:
      'The yearly fee a mutual fund takes out of your money, already reflected in its price.',
  },
  TRI: {
    name: 'Total Return Index',
    meaning:
      'An index that counts dividends as well as price changes, so it is the fair yardstick for funds.',
  },
  UAN: {
    name: 'Universal Account Number',
    meaning:
      'Your permanent EPF ID, which stays with you and links your accounts across jobs.',
  },
  ULIP: {
    name: 'Unit Linked Insurance Plan',
    meaning:
      'A product that mixes life insurance with market investing, often with charges that are hard to see.',
  },
  VDA: {
    name: 'Virtual Digital Asset',
    meaning:
      "The tax law's name for crypto, NFTs and similar assets, which have their own strict tax rules.",
  },
  VPF: {
    name: 'Voluntary Provident Fund',
    meaning:
      'Extra money you choose to put into your EPF beyond the compulsory amount.',
  },
}
