// Each pair contains the English copy followed by the Persian copy.
const profile = {
  services: [
    {
      name: ['APIs & integrations', 'ساخت و اتصال API'],
      title: ['You need a backend for a new feature.', 'قابلیت جدید محصول شما به بک‌اند نیاز دارد.'],
      body: [
        'I start with what the user needs to do. I define the requests, responses and failure cases with your team, then build REST endpoints in Node.js and TypeScript. I connect them to your relational database and any services the feature depends on.',
        'از کاری شروع می‌کنم که کاربر باید انجام بدهد. همراه تیم شما ورودی، خروجی و حالت‌های خطا را مشخص می‌کنم. سپس با Node.js و TypeScript مسیرهای REST را می‌سازم و به پایگاه دادهٔ رابطه‌ای و سرویس‌های موردنیاز وصل می‌کنم.',
      ],
      outcome: [
        'A working API with tests for successful and failed requests.',
        'یک API قابل استفاده، همراه با تست درخواست‌های موفق و ناموفق.',
      ],
      stack: ['Node.js', 'TypeScript', 'REST', 'SQL'],
      link: '#experience',
      cta: ['My production experience', 'تجربهٔ کاری من'],
    },
    {
      name: ['Debugging & monitoring', 'عیب‌یابی و پایش'],
      title: ['Something fails only in production.', 'مشکلی که فقط در محیط عملیاتی رخ می‌دهد.'],
      body: [
        'I trace a failing request through logs and service metrics, reproduce the issue and test the fix. At Part, I built OpenSearch and SigNoz dashboards to help the team investigate these failures. I also use Grafana to monitor services.',
        'مسیر درخواست ناموفق را در لاگ‌ها و شاخص‌های سرویس دنبال می‌کنم، خطا را بازسازی می‌کنم و راه‌حل را می‌آزمایم. در پارت برای بررسی این خطاها در OpenSearch و SigNoz داشبورد ساختم. برای پایش سرویس‌ها از Grafana هم استفاده می‌کنم.',
      ],
      outcome: [
        'A tested fix and a way to spot the same problem if it returns.',
        'رفع خطا همراه با تست و روشی برای تشخیص تکرار آن.',
      ],
      stack: ['OpenSearch', 'SigNoz', 'Grafana'],
      link: '#contact',
      cta: ['Describe the issue', 'شرح مشکل'],
    },
    {
      name: ['Refactoring & testing', 'بازآرایی و تست کد'],
      title: ['A change in one place breaks another.', 'تغییر یک بخش، بخش دیگری را خراب می‌کند.'],
      body: [
        'I capture the existing behavior in Mocha tests before changing the code. I’ve worked with layered, clean and service-based architectures, so I can follow your project’s conventions and separate tangled responsibilities in small, reviewable changes.',
        'قبل از تغییر، رفتار فعلی کد را با تست‌های Mocha ثبت می‌کنم. تجربهٔ کار با معماری لایه‌ای، Clean و سرویس‌محور کمک می‌کند ساختار پروژه را بشناسم و مسئولیت‌های درهم‌تنیده را در تغییرات کوچک و قابل بازبینی از هم جدا کنم.',
      ],
      outcome: [
        'Smaller changes backed by unit, API, functional and integration tests.',
        'تغییرات کوچک با پوشش تست‌های واحد، API، عملکردی و یکپارچه.',
      ],
      stack: ['JavaScript', 'TypeScript', 'Mocha', 'Git'],
      link: '#contact',
      cta: ['Discuss your codebase', 'گفت‌وگو دربارهٔ کد پروژه'],
    },
    {
      name: ['Delivery & CI/CD', 'انتشار و CI/CD'],
      title: [
        'Your team repeats the same release steps.',
        'تیم شما برای هر انتشار کارهای تکراری انجام می‌دهد.',
      ],
      body: [
        'I write and maintain GitLab CI/CD pipelines and Bash scripts for Linux deployments. In my team, I follow an issue from development through merge request review, merge and release. I also review other developers’ changes.',
        'برای انتشار سرویس‌ها روی لینوکس، فرایندهای GitLab CI/CD و اسکریپت‌های Bash را می‌نویسم و نگهداری می‌کنم. در تیم، کار را از ثبت مسئله و توسعه تا بازبینی کد، ادغام و انتشار دنبال می‌کنم و تغییرات هم‌تیمی‌ها را هم بررسی می‌کنم.',
      ],
      outcome: [
        'A repeatable deployment process that your team can review in Git.',
        'فرایند انتشار تکرارپذیر که تیمتان می‌تواند مراحلش را در Git بازبینی کند.',
      ],
      stack: ['GitLab CI/CD', 'Bash', 'Linux'],
      link: '#lab',
      cta: ['Try the release demo', 'دیدن دموی انتشار'],
    },
    {
      name: ['Web apps & prototypes', 'وب‌اپ و نمونهٔ اولیه'],
      title: [
        'You want to try the workflow before committing to it.',
        'می‌خواهید قبل از توسعه، مسیر کاربر را امتحان کنید.',
      ],
      body: [
        'I use AI coding agents to build interactive React and Next.js interfaces. I work through the screens and data together so you can try a sales pipeline, a checkout or a search flow before deciding what to build next.',
        'با کمک ایجنت‌های برنامه‌نویسی، رابط‌های تعاملی React و Next.js می‌سازم. صفحه‌ها و داده‌ها را کنار هم پیش می‌برم تا بتوانید فرایند فروش، ثبت سفارش یا جست‌وجو را امتحان کنید و برای ادامهٔ توسعه تصمیم بگیرید.',
      ],
      outcome: [
        'A working prototype your team can click through on desktop and mobile.',
        'نمونهٔ اولیه‌ای که اعضای تیمتان روی موبایل و دسکتاپ امتحان می‌کنند.',
      ],
      stack: ['React', 'Next.js', 'TypeScript'],
      link: '#work',
      cta: ['Explore my web apps', 'مشاهدهٔ وب‌اپ‌ها'],
    },
  ],
  learning: [
    {
      name: ['AI agents & language models', 'ایجنت‌ها و مدل‌های زبانی'],
      body: [
        'I’m building small agents with Google ADK and experimenting with tool calling. I’ve connected models from different providers through OpenAI-compatible APIs and written system prompts to guide when an agent uses a tool. I’m also exploring embeddings, retrieval-augmented generation (RAG) and MCP.',
        'با Google ADK ایجنت‌های کوچک می‌سازم و فراخوانی ابزارها را تمرین می‌کنم. با APIهای سازگار با OpenAI مدل‌های چند ارائه‌دهنده را به برنامه وصل کرده‌ام و برای انتخاب ابزار، دستورهای سیستمی نوشته‌ام. با بردارهای معنایی، بازیابی اطلاعات برای تولید پاسخ (RAG) و MCP هم آشنایی دارم.',
      ],
    },
    {
      name: ['Go, databases & architecture', 'زبان Go، پایگاه داده و معماری'],
      body: [
        'I’ve taught myself Go to an intermediate level and practice with NestJS, Express, PostgreSQL and Docker in personal projects. I’m studying SOLID principles and design patterns, with a particular interest in how distributed services share state.',
        'زبان Go را به‌صورت خودآموز تا سطح متوسط یاد گرفته‌ام. در پروژه‌های شخصی با NestJS، Express، PostgreSQL و Docker تمرین می‌کنم. اصول SOLID و الگوهای طراحی را مطالعه می‌کنم و به اشتراک وضعیت بین سرویس‌های توزیع‌شده علاقه دارم.',
      ],
    },
    {
      name: ['AI-assisted media & editing', 'تولید محتوا و تدوین'],
      body: [
        'I also create images, music and long-form video with AI tools. I’m learning to edit in CapCut.',
        'با ابزارهای هوش مصنوعی تصویر، موسیقی و ویدئوی بلند هم تولید می‌کنم. این روزها در حال یادگیری تدوین ویدئو با CapCut هستم.',
      ],
    },
  ],
}

const tools = [
    [
      'Node.js',
      'توسعهٔ سرویس ثبت‌نام در چارچوب اختصاصی پارت',
      'Registration services on a custom Node.js framework',
    ],
    ['TypeScript', 'طراحی و نگهداری APIهای احراز هویت', 'Building and maintaining verification APIs'],
    ['Redis', 'اشتراک وضعیت نشست بین سرورها', 'Sharing session state across servers'],
    ['Mocha', 'آزمون واحد و یکپارچهٔ سرویس‌ها', 'Unit and integration testing'],
    ['GitLab', 'بازبینی کد و خودکارسازی انتشار', 'Code reviews and release pipelines'],
    ['SigNoz', 'ساخت داشبورد پایش سرویس‌ها', 'Building dashboards for production services'],
    ['Bash', 'اسکریپت‌های انتشار در لینوکس', 'Linux deployment scripts'],
    ['OpenSearch', 'بررسی لاگ‌ها و ساخت داشبورد', 'Log analysis and dashboards'],
    ['Grafana', 'پایش عملکرد سرویس‌ها', 'Monitoring service performance'],
  ],
  extras = [
    ['Go', 'یادگیری خودآموز زبان Go', 'Learning Go independently'],
    ['NestJS', 'تمرین طراحی سرویس‌ها', 'Practicing service design'],
    ['Docker', 'تمرین اجرای سرویس‌ها در کانتینر', 'Exploring containerized services'],
    ['RAG', 'مطالعهٔ بازیابی اطلاعات برای پاسخ‌گویی', 'Exploring retrieval for question answering'],
    ['Google ADK', 'آزمایش ساخت ایجنت‌های هوش مصنوعی', 'Prototyping AI agents'],
    ['MCP', 'آشنایی با اتصال مدل به ابزارها', 'Learning how models connect to tools'],
    ['CapCut', 'تمرین تدوین ویدئو', 'Learning video editing'],
    ['PostgreSQL', 'مطالعهٔ پایگاه دادهٔ رابطه‌ای', 'Exploring relational databases'],
    ['Express', 'تمرین ساخت API', 'Practicing API development'],
  ]
