import type { Feature } from './types';

/**
 * Genoa (for companies): payroll.
 *
 * Confirmed by the owner (18 Dec 2026): payroll is part of Genoa. The details come from the Genoa app itself (`UAS`
 * repo, commit 6af468f: Models/Employee.cs, PayrollItemType.cs, PayrollSettings.cs, Services/PayrollCalculator.cs,
 * PayrollEntryBuilder.cs, PayrollService.cs, Controllers/Payroll*.cs, Helpers/SidebarMenu.cs) and the owner's promo
 * video. Screen names are the app's own («كشوف الرواتب», «اعتماد وترحيل القيد», «أرصدة سلف الموظفين» …).
 *
 * Deliberately not said, because the app does not do it: an income-tax table shipped with the program (the company
 * enters the one in force), attendance or time tracking, payslips per employee, bank-transfer files, cost centres,
 * payroll in dollars, importing employees from Excel. Listed in CLAIMS-TO-VERIFY.md, "Payroll".
 */
export const payrollFeature: Feature = {
  slug: 'payroll',
  icon: 'payroll',
  related: ['accounting', 'unified-accounting-system', 'customer-supplier-ledgers'],
  content: {
    ar: {
      title: "برنامج رواتب للشركات العراقية مع قيود تلقائية | Genoa",
      description:
        "الرواتب في برنامج Genoa: بطاقات الموظفين، والمخصصات والاستقطاعات، وضريبة الدخل والضمان الاجتماعي، والسلف بالأقساط، وكشف شهري يُرحَّل قيده عند اعتماده.",
      h1: "الرواتب في برنامج Genoa: كشف شهري يُقيَّد في الحسابات عند اعتماده",
      navLabel: "الرواتب",
      cardSummary:
        "بطاقات الموظفين وكشف رواتب شهري بالاستحقاقات والاستقطاعات، يُرحَّل قيده في الحسابات عند اعتماده.",
      answer:
        "الرواتب في برنامج Genoa هي الوحدة التي تُعدّ فيها الشركة كشف رواتب موظفيها كل شهر، بالاستحقاقات والاستقطاعات وصافي راتب كل موظف. ويُبنى الكشف من بطاقات الموظفين، ويحتسب ضريبة الدخل والضمان الاجتماعي وأقساط السلف. وعند اعتماد الكشف يُرحَّل قيده في الحسابات تلقائياً، لأن الرواتب جزء من البرنامج نفسه الذي يضم الحسابات والمخازن والمبيعات والمشتريات.",
      keyFacts: [
        { label: "الكشف", value: "كشف رواتب شهري بالاستحقاقات والاستقطاعات وصافي الراتب" },
        { label: "الاستقطاعات", value: "ضريبة الدخل، الضمان الاجتماعي، أقساط السلف، وأي استقطاع تعرّفه الشركة" },
        { label: "في الحسابات", value: "قيد واحد يُرحَّل تلقائياً عند اعتماد الكشف" },
        { label: "العملة", value: "الدينار العراقي" },
        { label: "التصدير", value: "طباعة الكشف وتصديره إلى Excel" },
      ],
      sections: [
        {
          heading: "ماذا تحمل بطاقة الموظف في Genoa؟",
          body: [
            "لكل موظف بطاقة فيها اسمه وعنوانه الوظيفي وراتبه الاسمي، ومخصصاته واستقطاعاته الشهرية المعتادة، كلٌّ منها مبلغ ثابت أو نسبة من الراتب.",
            "وفي البطاقة أيضاً ما يحتاجه احتساب الضمان الاجتماعي وضريبة الدخل: هل الموظف مشمول بالضمان ورقمه فيه، وحالته الزوجية وعدد معاليه. ولكل موظف حساب سلفة خاص به في دليل الحسابات.",
          ],
        },
        {
          heading: "كيف تُعرَّف المخصصات والاستقطاعات؟",
          body: [
            "تعرّف الشركة أنواع المخصصات والاستقطاعات التي تستخدمها، وتربط كل نوع بحسابه في دليل الحسابات. ويُدخَل كل نوع بإحدى ثلاث طرق:",
          ],
          bullets: [
            "ثابت من بطاقة الموظف: المبلغ أو النسبة نفسها كل شهر، مثل مخصصات النقل.",
            "يُكتب في الكشف كل شهر: مثل المكافآت والجزاءات.",
            "بالأيام أو الساعات: مثل العمل الإضافي والغيابات، فيُكتب عدد الساعات أو الأيام ويُحتسب المبلغ من أجر الساعة أو اليوم بالنسبة التي تحددها الشركة.",
          ],
        },
        {
          heading: "كيف تُحتسب ضريبة الدخل والضمان الاجتماعي في Genoa؟",
          body: [
            "تُدخل الشركة جدول ضريبة الدخل النافذ عليها، بسماحاته السنوية وشرائحه وتاريخ نفاذه، ويحتسب Genoa ضريبة كل موظف شهرياً من دخله الخاضع وسماحاته. ولا يأتي البرنامج بجدول جاهز، لأن الجدول يتبع القانون النافذ على الشركة.",
            "وللضمان الاجتماعي تُدخل الشركة حصة الموظف وحصة صاحب العمل بتاريخ نفاذهما، ويُستقطع من الموظفين المشمولين حصتهم، وتظهر حصة صاحب العمل في الكشف وفي قيده.",
          ],
        },
        {
          heading: "كيف تُسترد سلف الموظفين؟",
          body: [
            "تُسجَّل سلفة الموظف على حسابه الخاص، ويمكن تقسيطها على عدد من الأشهر، فيأخذ كشف كل شهر القسط تلقائياً. ولا يُستقطع أكثر من الرصيد المتبقي على الموظف.",
            "ويعرض تقرير «أرصدة سلف الموظفين» ما بقي على كل موظف وقسطه الشهري وعدد الأقساط المتبقية.",
          ],
        },
        {
          heading: "ماذا يحدث عند اعتماد كشف الرواتب؟",
          body: [
            "يُبنى كشف الشهر من بطاقات الموظفين النشطين. ويمكن تعديل مبلغ في الكشف مع ذكر السبب، وتظهر المبالغ المعدّلة يدوياً في الكشف. وقبل الاعتماد ينبّه البرنامج إلى ما يجب تصحيحه، مثل موظف نشط غير موجود في الكشف أو سلفة لم تُستقطع.",
            "وعند «اعتماد وترحيل القيد» يُرحَّل قيد واحد في الحسابات: الرواتب والمخصصات مصروفاً، والضريبة والضمان التزاماتٍ على الشركة، والأقساط على حساب سلفة كل موظف، والصافي على حساب الدفع. ويمكن دفع الرواتب مباشرة من صندوق أو مصرف، أو تسجيلها رواتب مستحقة ثم دفعها بعد أيام بقيد دفع مستقل. والكشف المعتمد لا يُعدَّل إلا بعد إلغاء اعتماده، وعندها يُعكس قيده.",
          ],
          bullets: [
            "يُعدّ الكشفَ المحاسب، ويعتمده من له صلاحية الترحيل، مثل المدقق أو مدير الجهة.",
            "يُطبع الكشف على ورق A4 بالعرض، مع صافي الرواتب كتابةً وخانات التواقيع، ويُصدَّر إلى Excel.",
          ],
        },
        {
          heading: "ماذا تسأل عن الرواتب في العرض التوضيحي؟",
          body: ["أحضر إلى العرض كشف رواتب شهر سابق، واطرح أسئلة مثل:"],
          bullets: [
            "كيف تُعرَّف مخصصاتنا واستقطاعاتنا الحالية في البرنامج؟",
            "كيف أُدخل جدول ضريبة الدخل ونسب الضمان النافذة علينا؟",
            "كيف تُقسَّط سلفة موظف وكيف أتابع رصيدها؟",
            "كيف يظهر قيد الرواتب في الحسابات بعد الاعتماد؟",
          ],
        },
      ],
      screenshotAlt:
        "كشف رواتب شهري في Genoa: الراتب الاسمي والمخصصات والعمل الإضافي في الاستحقاقات، والضمان والجزاءات في الاستقطاعات، وصافي راتب كل موظف، ببيانات تجريبية.",
      screenshotCaption: "كشف رواتب شهري في Genoa ببيانات تجريبية.",
      faqs: [
        {
          q: "هل يأتي Genoa بجدول ضريبة الدخل العراقي جاهزاً؟",
          a: [
            "لا. تُدخل الشركة جدول ضريبة الدخل النافذ عليها، بسماحاته السنوية وشرائحه وتاريخ نفاذه، ثم يحتسب Genoa الضريبة شهرياً لكل موظف.",
            "وإذا تغيّر القانون تُضاف جداول جديدة بتاريخ نفاذها، فيستخدم كل كشف الجدول النافذ في تاريخه.",
          ],
        },
        {
          q: "هل يمكن إعداد أكثر من كشف رواتب في الشهر نفسه؟",
          a: [
            "نعم. يمكن إعداد أكثر من كشف للشهر الواحد، ويُميَّز كل كشف بوصف، مثل كشف للملاك الدائم وآخر لغيرهم.",
          ],
        },
        {
          q: "هل يمكن تعديل كشف رواتب بعد اعتماده؟",
          a: [
            "لا يُعدَّل الكشف المعتمد مباشرة. يُلغى اعتماده أولاً فيُعكس قيده ويعود الكشف مسودة، ثم يُعدَّل ويُعتمد من جديد.",
          ],
        },
      ],
    },
    en: {
      title: "Payroll Software for Iraqi Companies | Genoa",
      description:
        "Payroll in Genoa: employee cards, allowances and deductions, income tax and social security, advances in instalments, and a monthly sheet posted when approved.",
      h1: "Payroll in Genoa: a monthly sheet posted to the accounts when approved",
      navLabel: "Payroll",
      cardSummary:
        "Employee cards and a monthly payroll sheet with earnings and deductions, posted to the accounts when approved.",
      answer:
        "Payroll in Genoa is the module where a company prepares its monthly payroll sheet, with each employee's earnings, deductions and net pay. The sheet is built from the employee cards and calculates income tax, social security and advance instalments. When the sheet is approved, its journal entry is posted to the accounts automatically, because payroll is part of the same product as accounting, inventory, and sales and purchasing.",
      keyFacts: [
        { label: "The sheet", value: "A monthly payroll sheet with earnings, deductions and net pay" },
        { label: "Deductions", value: "Income tax, social security, advance instalments, and any deduction the company defines" },
        { label: "In the accounts", value: "One journal entry, posted automatically when the sheet is approved" },
        { label: "Currency", value: "Iraqi dinar" },
        { label: "Output", value: "Print the sheet or export it to Excel" },
      ],
      sections: [
        {
          heading: "What is on an employee card in Genoa?",
          body: [
            "Each employee has a card with their name, job title and basic salary, and their usual monthly allowances and deductions, each either a fixed amount or a percentage of salary.",
            "The card also holds what social security and income tax need: whether the employee is covered by social security and their number, their marital status and number of dependants. Each employee has their own advance account in the chart of accounts.",
          ],
        },
        {
          heading: "How are allowances and deductions set up?",
          body: [
            "The company defines the allowance and deduction types it uses and links each one to its account in the chart of accounts. Each type is entered in one of three ways:",
          ],
          bullets: [
            "Fixed, from the employee card: the same amount or percentage every month, such as a transport allowance.",
            "Typed on each month's sheet: such as bonuses and penalties.",
            "In days or hours: such as overtime and absence. You type the number of hours or days, and the amount is worked out from the hourly or daily wage at the rate the company sets.",
          ],
        },
        {
          heading: "How are income tax and social security calculated in Genoa?",
          body: [
            "The company enters the income-tax table that applies to it, with its yearly allowances, brackets and effective date, and Genoa calculates each employee's monthly tax from their taxable income and allowances. Genoa does not come with a ready-made table, because the table follows the law that applies to the company.",
            "For social security, the company enters the employee's and the employer's shares with their effective date. Covered employees have their share deducted, and the employer's share appears on the sheet and in its journal entry.",
          ],
        },
        {
          heading: "How are employee advances recovered?",
          body: [
            "An employee's advance is recorded on their own account and can be split into monthly instalments, which each month's sheet takes automatically. No more is deducted than the employee still owes.",
            "The employee advance balances report shows what each employee still owes, their monthly instalment and how many instalments are left.",
          ],
        },
        {
          heading: "What happens when a payroll sheet is approved?",
          body: [
            "Each month's sheet is built from the cards of active employees. An amount on the sheet can be changed with a reason, and manually changed amounts are listed on the sheet. Before approval, Genoa points out what needs correcting, such as an active employee missing from the sheet or an advance not recovered.",
            "When the sheet is approved, one journal entry is posted: salaries and allowances as expenses, tax and social security as liabilities, instalments to each employee's advance account, and net pay to the payment account. Salaries can be paid straight from a cash or bank account, or recorded as accrued salaries and paid a few days later with a separate payment entry. An approved sheet cannot be edited until its approval is cancelled, which reverses its entry.",
          ],
          bullets: [
            "An accountant prepares the sheet, and someone with posting rights, such as the auditor or the organisation's manager, approves it.",
            "The sheet prints on A4 landscape, with net pay written out in words and signature boxes, and exports to Excel.",
          ],
        },
        {
          heading: "What should you ask about payroll in a demo?",
          body: ["Bring a payroll sheet from a past month to the demo, and ask questions like these:"],
          bullets: [
            "How are our current allowances and deductions set up in Genoa?",
            "How do I enter the income-tax table and social security rates that apply to us?",
            "How is an employee's advance split into instalments, and how do I follow its balance?",
            "How does the payroll entry appear in the accounts after approval?",
          ],
        },
      ],
      screenshotAlt:
        "A monthly payroll sheet in Genoa: basic salary, allowances and overtime under earnings, social security and penalties under deductions, and each employee's net pay, with demo data.",
      screenshotCaption: "A monthly payroll sheet in Genoa, with demo data.",
      faqs: [
        {
          q: "Does Genoa come with the Iraqi income-tax table built in?",
          a: [
            "No. The company enters the income-tax table that applies to it, with its yearly allowances, brackets and effective date, and Genoa then calculates each employee's tax every month.",
            "When the law changes, a new table is added with its effective date, and each sheet uses the table in force on its date.",
          ],
        },
        {
          q: "Can there be more than one payroll sheet in the same month?",
          a: [
            "Yes. A month can have more than one sheet, each told apart by a description, such as one for permanent staff and another for everyone else.",
          ],
        },
        {
          q: "Can a payroll sheet be changed after it is approved?",
          a: [
            "Not directly. Its approval is cancelled first, which reverses its entry and returns the sheet to draft; it is then edited and approved again.",
          ],
        },
      ],
    },
  },
};
