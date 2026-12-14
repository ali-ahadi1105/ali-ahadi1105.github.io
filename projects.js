// برای افزودن نمونه، یک مورد را کپی کنید و id یکتا بدهید. راهنما در README.md است.
// اولین عکس جلد است. اگر عکس ندارید، کل فیلد images را حذف کنید.
const projects = [
{
    id: 'nimbus',
    repo: 'Nimbus-crm',
    title: 'Nimbus CRM',
    category: {fa:'مدیریت مشتریان', en:'Customer management'},
    summary: {
      fa:'فضای کار تیم فروش برای پیگیری مشتریان، جابه‌جایی فرصت‌های فروش بین مراحل و مشاهدهٔ گزارش‌ها.',
      en:'A sales workspace that connects customer records, a visual deal pipeline and team reports.'
    },
    details: {
      fa:'کارشناس فروش می‌تواند سوابق مشتری را در پنل کناری ببیند و کارت هر فرصت را بین هفت مرحلهٔ فروش جابه‌جا کند. داشبورد و گزارش‌ها با داده‌های نمونه، توزیع سرنخ‌ها و روند درآمد را نمایش می‌دهند.',
      en:'Sales reps can open a customer’s history without leaving the list, then drag an opportunity through seven pipeline stages. The dashboard uses sample data to show revenue trends and the distribution of leads.'
    },
    stack: ['React','TypeScript','Next.js','Tailwind CSS'],
    color: '#8d86ef', mobile: 'nimbus13.webp',
    images: [
      ['nimbus1.webp','داشبورد فروش','Sales overview'],
      ['nimbus4.webp','مراحل فروش','Deal pipeline'],
      ['nimbus3.webp','پروندهٔ مشتری','Customer record'],
      ['nimbus10.webp','گزارش‌ها','Reports'],
      ['nimbus16.webp','نمای روشن','Light theme'],
      ['nimbus13.webp','سوابق فعالیت در موبایل','Mobile activity log']
    ]
  },
    {
    id: 'nova',
    repo: 'Novacommerce',
    title: 'NovaCommerce',
    category: {fa:'فروشگاه آنلاین', en:'E-commerce'},
    summary: {
      fa:'از جست‌وجوی محصول و مقایسهٔ گزینه‌ها تا پرداخت چندمرحله‌ای و بررسی فروش در پنل مدیریت.',
      en:'A storefront with live product search, a multi-step checkout and a dashboard for tracking orders and revenue.'
    },
    details: {
      fa:'خریدار می‌تواند محصولات را فیلتر کند، مشخصات هر مدل را ببیند و سبد خریدش را برای مراجعهٔ بعد نگه دارد. هنگام ثبت سفارش، سرور کد تخفیف را بررسی و سفارش را در پایگاه داده ذخیره می‌کند. پرداخت در این پروژه شبیه‌سازی شده است.',
      en:'Customers can filter the catalog, inspect variants and return to a saved cart. At checkout, the server validates the coupon and saves the order. The payment step is simulated. The admin view breaks down order status and best-selling products.'
    },
    stack: ['Next.js','TypeScript','Prisma','Zustand','SQLite'],
    color: '#efac45', mobile: 'nova30.webp',
    images: [
      ['nova1.webp','ویترین فروشگاه','Storefront'],
      ['nova6.webp','فیلتر محصولات','Catalog filters'],
      ['nova8.webp','جزئیات و انتخاب مدل','Product variants'],
      ['nova18.webp','مرور سفارش','Order review'],
      ['nova19.webp','گزارش فروش','Sales analytics'],
      ['nova30.webp','ویترین در موبایل','Mobile storefront']
    ]
  },
  {
    id: 'directory',
    repo: 'business-directory-platform',
    title: {fa:'راهنمای کسب‌وکارها', en:'Business Directory'},
    category: {fa:'وب‌اپلیکیشن فارسی', en:'Persian web app'},
    summary: {
      fa:'جست‌وجوی کسب‌وکارهای ایرانی بر اساس شهر و صنف، با صفحهٔ اختصاصی و پنل مدیریت اطلاعات.',
      en:'A Persian directory with city and category filters, business profiles and an admin console.'
    },
    details: {
      fa:'کاربر از صفحهٔ جست‌وجو به فهرست نتایج و سپس به اطلاعات تماس هر کسب‌وکار می‌رسد. مدیر می‌تواند دسته‌بندی‌ها و مشخصات کسب‌وکار را ویرایش کند. رابط راست‌به‌چپ برای موبایل و دسکتاپ طراحی شده است.',
      en:'Visitors can narrow results by city and category and open a listing for contact details. Administrators manage business profiles and categories through role-based controls. The right-to-left layout adapts to desktop and mobile.'
    },
    stack: ['Next.js','TypeScript','Prisma','SQLite','Tailwind CSS'],
    color: '#59b6d6', mobile: 'directory10.webp',
    images: [
      ['directory14.webp','جست‌وجوی فارسی','Persian search'],
      ['directory2.webp','نتایج جست‌وجو','Search results'],
      ['directory4.webp','صفحهٔ کسب‌وکار','Business profile'],
      ['directory6.webp','داشبورد مدیر','Admin dashboard'],
      ['directory7.webp','مدیریت کسب‌وکارها','Listing management'],
      ['directory10.webp','جست‌وجو در موبایل','Mobile search']
    ]
  },
  {
    id:'taskflow', repo:'HelpDesk', title:'TaskFlow',
    illustration:'taskflow.svg',
    category:{fa:'مدیریت پروژه',en:'Project management'},
    summary:{fa:'فضای کار تیمی با نقش‌های کاربری، برد وظایف، مهلت تحویل و تاریخچهٔ تغییرات.',en:'Team workspaces with role-based access, task boards, due dates and an activity history.'},
    details:{fa:'رابط React با API مبتنی بر NestJS ارتباط دارد. اعضای تیم می‌توانند وظایف را به افراد محول کنند، اولویت تعیین کنند و برای هر کار نظر بگذارند.',en:'A React client connects to a NestJS API. Team members can assign tasks, set priorities and discuss each task in its own comment thread.'},
    stack:['NestJS','React','PostgreSQL','Redis','Prisma']
  },
  {
    id:'notebook', repo:'notebookAI', title:'NotebookAI',
    illustration:'notebook.svg',
    category:{fa:'هوش مصنوعی',en:'AI applications'},
    summary:{fa:'دفترچهٔ پژوهش دوزبانه برای پرسش از اسناد، مشاهدهٔ ارجاع به متن و تولید یادداشت.',en:'A bilingual research notebook for asking questions about documents, reviewing citations and generating notes.'},
    details:{fa:'کاربر فایل یا نشانی وب را به هر دفترچه اضافه می‌کند. رابط سه‌ستونه امکان مرور منابع، گفت‌وگو و بررسی یادداشت‌ها را در کنار هم فراهم می‌کند.',en:'Users add files or web pages to a notebook. A three-pane interface keeps sources, conversation and study notes side by side.'},
    stack:['Next.js','TypeScript','Prisma','RAG']
  }
]
