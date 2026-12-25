// Every project on the site. The build turns each entry into a card in the Portfolio section
// and a case study page in English and Khmer. After editing, run:  node tools/build.mjs
//
// Optional fields worth filling in when you have them (they only show when present):
//   role:   {en:'...', km:'...'}   what you personally did
//   result: {en:'...', km:'...'}   what changed for the client, ideally with a number
//
// cat is one of: web, design, tools, games
//
// menuOnly: true keeps a project out of the Portfolio section (no card, no case study page).
// It stays in the Projects menu in index.html. Remove the flag to show it again, and add a
// filter button in index.html if its category has none.

export const projects = [
  {
    slug: 'ministry', cat: 'web', image: 'shots/ministry', kind: 'shot',
    live: 'https://hrms.space/',
    tags: ['Laravel', 'PHP', 'MySQL', 'HTML'],
    title: { en: 'Ministry Website', km: 'គេហទំព័រក្រសួង' },
    card: {
      en: 'Digital front door for a high-level government department — authoritative, accessible, and service-oriented for its citizens.',
      km: 'ច្រកទ្វារឌីជីថល សម្រាប់ស្ថាប័នរដ្ឋាភិបាលកម្រិតខ្ពស់ — មានភាពជឿជាក់ ងាយស្រួលប្រើ និងផ្តោតលើសេវាសម្រាប់ប្រជាពលរដ្ឋ។'
    },
    need: {
      en: 'The disability identification programme serves people across Cambodia. Citizens need to understand the process and check a disability card, and staff need to publish updates without a developer.',
      km: 'កម្មវិធីអត្តសញ្ញាណកម្មពិការភាពបម្រើប្រជាពលរដ្ឋទូទាំងប្រទេស។ ប្រជាពលរដ្ឋត្រូវយល់ពីនីតិវិធី និងផ្ទៀងផ្ទាត់ប័ណ្ណពិការភាព ហើយបុគ្គលិកត្រូវអាចផ្សព្វផ្សាយព័ត៌មានដោយខ្លួនឯង។'
    },
    built: {
      en: ['A public site in Khmer and English', 'Disability card verification by name or card number', 'Pages for procedures, legal background, reports and frequent questions', 'A library of videos, documents, photos and audio', 'Built on Laravel as a content management system'],
      km: ['គេហទំព័រសាធារណៈជាភាសាខ្មែរ និងអង់គ្លេស', 'ការផ្ទៀងផ្ទាត់ប័ណ្ណពិការភាពតាមឈ្មោះ ឬលេខកូដ', 'ទំព័រនីតិវិធី ក្របខ័ណ្ឌច្បាប់ របាយការណ៍ និងសំណួរចម្លើយ', 'បណ្ណាល័យវីដេអូ ឯកសារ រូបភាព និងសំឡេង', 'បង្កើតដោយ Laravel ជាប្រព័ន្ធគ្រប់គ្រងមាតិកា']
    }
  },
  {
    slug: 'student-app', cat: 'web', image: 'shots/students', kind: 'shot',
    live: 'https://reach-m3xo.onrender.com/', repo: 'https://github.com/rinrithyreach/studentapp', slow: true,
    tags: ['Vue.js', 'JavaScript', 'HTML'],
    title: { en: 'Student Management System', km: 'ប្រព័ន្ធគ្រប់គ្រងនិស្សិត' },
    card: {
      en: 'Streamlined platform for managing student records, tracking academic progress, and searching the student directory with ease.',
      km: 'វេទិកាសម្រាប់គ្រប់គ្រងកំណត់ត្រានិស្សិត តាមដានវឌ្ឍនភាពសិក្សា និងស្វែងរកព័ត៌មាននិស្សិត យ៉ាងងាយស្រួល។'
    },
    need: {
      en: 'Student records spread over paper and spreadsheets are slow to search and easy to get wrong. This puts them in one place that opens in a browser.',
      km: 'កំណត់ត្រានិស្សិតលើក្រដាស និងតារាងផ្សេងៗ ពិបាកស្វែងរក និងងាយខុស។ កម្មវិធីនេះប្រមូលវានៅកន្លែងតែមួយ ក្នុងកម្មវិធីរុករក។'
    },
    built: {
      en: ['A dashboard with total enrolment, active students and average score', 'Registration and editing of student records', 'A directory searched by name or ID', 'Light and dark themes'],
      km: ['ផ្ទាំងបង្ហាញចំនួននិស្សិតសរុប និស្សិតសកម្ម និងពិន្ទុមធ្យម', 'ការចុះឈ្មោះ និងកែប្រែកំណត់ត្រានិស្សិត', 'បញ្ជីនិស្សិតស្វែងរកតាមឈ្មោះ ឬលេខសម្គាល់', 'ផ្ទៃភ្លឺ និងផ្ទៃងងឹត']
    }
  },
  {
    slug: 'e-commerce', cat: 'web', image: 'super-mart.webp', kind: 'logo', size: [640, 640],
    tags: ['PHP', 'MySQL', 'HTML'],
    title: { en: 'E-Commerce Platform', km: 'វេទិកា E-Commerce' },
    card: {
      en: 'Full-featured online store with secure payment integration and inventory management for a modern retail experience.',
      km: 'ហាងអនឡាញពេញលេញ ជាមួយការទូទាត់ប្រាក់សុវត្ថិភាព និងការគ្រប់គ្រងស្តុក សម្រាប់បទពិសោធន៍លក់រាយទំនើប។'
    },
    need: {
      en: 'A supermarket needs its shelves, stock and checkout to agree with each other online, so a customer never pays for something that has already sold out.',
      km: 'ផ្សារទំនើបត្រូវការឱ្យទំនិញ ស្តុក និងការទូទាត់ប្រាក់អនឡាញត្រូវគ្នា ដើម្បីកុំឱ្យអតិថិជនបង់ប្រាក់លើទំនិញដែលអស់ពីស្តុក។'
    },
    built: {
      en: ['A storefront where customers sign in, browse and order', 'Payment integration at checkout', 'Inventory management behind the store'],
      km: ['ហាងអនឡាញដែលអតិថិជនអាចចូលគណនី មើលទំនិញ និងបញ្ជាទិញ', 'ការទូទាត់ប្រាក់នៅពេលបញ្ជាទិញ', 'ការគ្រប់គ្រងស្តុកទំនិញ']
    },
    offline: true
  },
  {
    slug: 'restaurant', cat: 'web', image: 'super-mart.webp', kind: 'logo', size: [640, 640],
    tags: ['PHP', 'MySQL', 'HTML'],
    title: { en: 'Restaurants', km: 'ភោជនីយដ្ឋាន' },
    card: {
      en: 'Modern restaurant website with elegant design, smooth navigation, and a strong focus on user experience in a mobile-responsive layout.',
      km: 'គេហទំព័រភោជនីយដ្ឋានទំនើប រចនាស្រស់ស្អាត រុករកងាយស្រួល និងផ្តោតលើបទពិសោធន៍អ្នកប្រើ លើគ្រប់ទូរស័ព្ទ។'
    },
    need: {
      en: 'People choose a restaurant on their phone, often while already hungry. The menu has to open quickly and be easy to move through with one hand.',
      km: 'មនុស្សភាគច្រើនជ្រើសរើសភោជនីយដ្ឋានតាមទូរស័ព្ទ។ ម៉ឺនុយត្រូវបើកលឿន និងងាយស្រួលរុករកដោយដៃតែម្ខាង។'
    },
    built: {
      en: ['A menu organised by category', 'A layout that adapts from phone to desktop', 'Simple, smooth navigation'],
      km: ['ម៉ឺនុយរៀបចំតាមប្រភេទ', 'ប្លង់ដែលសម្របតាមទូរស័ព្ទ និងកុំព្យូទ័រ', 'ការរុករកសាមញ្ញ និងរលូន']
    },
    offline: true
  },
  {
    slug: 'wholesale', cat: 'web', image: 'premium-emporium.webp', kind: 'logo', size: [640, 640],
    tags: ['PHP', 'MySQL', 'HTML'],
    title: { en: 'Wholesale Website', km: 'គេហទំព័រលក់ដុំ' },
    card: {
      en: 'Responsive wholesale business platform connecting retailers and distributors directly with manufacturers and bulk suppliers.',
      km: 'វេទិកាអាជីវកម្មលក់ដុំ ភ្ជាប់អ្នកលក់រាយ និងអ្នកចែកចាយ ដោយផ្ទាល់ជាមួយរោងចក្រ និងអ្នកផ្គត់ផ្គង់ច្រើន។'
    },
    need: {
      en: 'Retailers and distributors buy in bulk, and every extra middleman adds time and cost. The site puts them in front of manufacturers and suppliers directly.',
      km: 'អ្នកលក់រាយ និងអ្នកចែកចាយទិញទំនិញច្រើន ហើយឈ្មួញកណ្តាលម្នាក់ៗបន្ថែមពេលវេលា និងថ្លៃដើម។ គេហទំព័រនេះភ្ជាប់ពួកគេដោយផ្ទាល់ជាមួយរោងចក្រ និងអ្នកផ្គត់ផ្គង់។'
    },
    built: {
      en: ['A product catalogue browsed by category', 'One place for buyers and bulk suppliers to meet', 'A responsive layout for phone and desktop'],
      km: ['កាតាឡុកទំនិញតាមប្រភេទ', 'កន្លែងតែមួយសម្រាប់អ្នកទិញ និងអ្នកផ្គត់ផ្គង់ច្រើន', 'ប្លង់ឆ្លើយតបសម្រាប់ទូរស័ព្ទ និងកុំព្យូទ័រ']
    },
    offline: true
  },
  {
    slug: 'imageup', menuOnly: true, cat: 'tools', image: 'shots/imageup', kind: 'shot',
    live: 'https://rinrithyreach.github.io/imageup/', repo: 'https://github.com/rinrithyreach/imageup',
    tags: ['JavaScript', 'ONNX Runtime', 'WebGPU'],
    title: { en: 'ImageUp AI', km: 'ImageUp AI' },
    card: {
      en: 'Makes small images 2, 4 or 8 times larger with an AI model that runs in the browser, so the picture never leaves the device.',
      km: 'ពង្រីករូបភាព 2, 4 ឬ 8 ដង ដោយម៉ូដែល AI ដែលដំណើរការក្នុងកម្មវិធីរុករក។ រូបភាពមិនចាកចេញពីឧបករណ៍របស់អ្នកទេ។'
    },
    need: {
      en: 'Most image upscalers ask for an account and send your picture to their server. This one does the same job on your own machine.',
      km: 'ឧបករណ៍ពង្រីករូបភាពភាគច្រើនតម្រូវឱ្យមានគណនី និងផ្ញើរូបភាពទៅម៉ាស៊ីនមេ។ កម្មវិធីនេះធ្វើការដដែលនៅលើឧបករណ៍របស់អ្នកផ្ទាល់។'
    },
    built: {
      en: ['Real-ESRGAN super-resolution running through ONNX Runtime Web', 'WebGPU when the browser has it, WebAssembly when it does not', 'A before and after slider to compare the result', 'About 10 MB on the first visit, then cached for the next one'],
      km: ['ម៉ូដែល Real-ESRGAN ដំណើរការតាម ONNX Runtime Web', 'ប្រើ WebGPU ពេលមាន និង WebAssembly ពេលគ្មាន', 'របារអូសប្រៀបធៀបមុន និងក្រោយ', 'ទាញយកប្រហែល 10 MB លើកដំបូង រួចរក្សាទុកសម្រាប់លើកក្រោយ']
    }
  },
  {
    slug: 'echotext', menuOnly: true, cat: 'tools', image: 'shots/echotext', kind: 'shot',
    live: 'https://rinrithyreach.github.io/echotext/', repo: 'https://github.com/rinrithyreach/echotext',
    tags: ['JavaScript', 'HTML', 'CSS'],
    title: { en: 'EchoText', km: 'EchoText' },
    card: {
      en: 'Turns English and Khmer text into speech on the device, with long recordings that can be paused and an MP3 to keep.',
      km: 'បំប្លែងអត្ថបទអង់គ្លេស និងខ្មែរទៅជាសំឡេងលើឧបករណ៍ផ្ទាល់ អាចបន្តការថតវែងៗ និងទាញយកជា MP3។'
    },
    need: {
      en: 'Text to speech rarely includes Khmer, and the services that do usually need a connection and an account. EchoText has both voices built in.',
      km: 'កម្មវិធីអានអត្ថបទកម្រមានភាសាខ្មែរ ហើយសេវាដែលមាន ច្រើនត្រូវការអ៊ីនធឺណិត និងគណនី។ EchoText មានសំឡេងទាំងពីរភាសារួចជាស្រេច។'
    },
    built: {
      en: ['English and Khmer voices that work offline', 'Texts up to 50,000 characters, split into sections you can cancel and continue later', 'Import from .txt, .docx and text-based .pdf files', 'A history of recordings with search and rename', 'An interface in English and Khmer'],
      km: ['សំឡេងអង់គ្លេស និងខ្មែរ ដំណើរការដោយគ្មានអ៊ីនធឺណិត', 'អត្ថបទរហូតដល់ 50,000 តួអក្សរ បែងចែកជាផ្នែក អាចបញ្ឈប់ និងបន្តពេលក្រោយ', 'នាំចូលឯកសារ .txt, .docx និង .pdf ដែលមានអត្ថបទ', 'ប្រវត្តិការថតសំឡេង អាចស្វែងរក និងប្ដូរឈ្មោះ', 'ចំណុចប្រទាក់ជាភាសាអង់គ្លេស និងខ្មែរ']
    }
  },
  {
    slug: 'pdf-pro', menuOnly: true, cat: 'tools', image: 'shots/pdfpro', kind: 'shot',
    live: 'https://rinrithyreach.github.io/pdfpro/', repo: 'https://github.com/rinrithyreach/pdfpro',
    tags: ['JavaScript', 'HTML', 'CSS'],
    title: { en: 'PDF PRO', km: 'PDF PRO' },
    card: {
      en: 'Merge, split, convert, sign and organise PDF files in the browser. Free, no sign-up, and files stay on the device.',
      km: 'បញ្ចូល បំបែក បំប្លែង ចុះហត្ថលេខា និងរៀបចំឯកសារ PDF ក្នុងកម្មវិធីរុករក។ ឥតគិតថ្លៃ មិនបាច់ចុះឈ្មោះ ហើយឯកសារនៅលើឧបករណ៍របស់អ្នក។'
    },
    need: {
      en: 'PDFs often hold contracts, IDs and invoices, which are the last files anyone should upload to an unknown website just to join two pages.',
      km: 'ឯកសារ PDF ច្រើនជាកិច្ចសន្យា អត្តសញ្ញាណប័ណ្ណ និងវិក្កយបត្រ ដែលមិនគួរផ្ញើទៅគេហទំព័រមិនស្គាល់ គ្រាន់តែដើម្បីបញ្ចូលទំព័រពីរ។'
    },
    built: {
      en: ['Merge, split, rotate, crop, reorder and extract pages', 'Convert between PDF and JPG, and pull the text out of a PDF', 'Watermarks, page numbers with Khmer numerals, and signatures', 'Light and dark themes, in English and Khmer', 'Plain HTML, CSS and JavaScript with no server'],
      km: ['បញ្ចូល បំបែក បង្វិល កាត់ រៀបលំដាប់ និងដកទំព័រ', 'បំប្លែងរវាង PDF និង JPG ព្រមទាំងដកអត្ថបទចេញពី PDF', 'ស្លាកទឹក លេខទំព័រជាលេខខ្មែរ និងហត្ថលេខា', 'ផ្ទៃភ្លឺ និងងងឹត ជាភាសាអង់គ្លេស និងខ្មែរ', 'HTML, CSS និង JavaScript សុទ្ធ គ្មានម៉ាស៊ីនមេ']
    }
  },
  {
    slug: 'chess', menuOnly: true, cat: 'games', image: 'shots/chess', kind: 'shot',
    live: 'https://rinrithyreach.github.io/chess/', repo: 'https://github.com/rinrithyreach/chess',
    tags: ['JavaScript', 'Firebase', 'Web Audio'],
    title: { en: 'Chess Game', km: 'ហ្គេមអុក' },
    card: {
      en: 'Chess in the browser for two players on one device, or one player against the computer, with the full rules.',
      km: 'ហ្គេមអុកក្នុងកម្មវិធីរុករក សម្រាប់អ្នកលេងពីរនាក់លើឧបករណ៍តែមួយ ឬលេងជាមួយកុំព្យូទ័រ តាមច្បាប់ពេញលេញ។'
    },
    need: {
      en: 'A quick game of chess should not need an install or an account. Open the page, pass the phone across the table, and play.',
      km: 'ការលេងអុកមួយក្តារមិនគួរត្រូវការដំឡើងកម្មវិធី ឬបង្កើតគណនីទេ។ គ្រាន់តែបើកទំព័រ ហុចទូរស័ព្ទទៅមិត្ត ហើយលេង។'
    },
    built: {
      en: ['All the rules, including castling, en passant, promotion and every kind of draw', 'A computer opponent', 'Saved games, so closing the tab does not lose the match', 'Support for online rooms through Firebase', 'Sound made in code with the Web Audio API'],
      km: ['ច្បាប់អុកពេញលេញ រួមទាំង castling, en passant ការដំឡើងកូនអុក និងការស្មើគ្រប់ប្រភេទ', 'លេងជាមួយកុំព្យូទ័រ', 'រក្សាទុកហ្គេម បិទទំព័រក៏មិនបាត់', 'គាំទ្របន្ទប់លេងអនឡាញតាម Firebase', 'សំឡេងបង្កើតដោយកូដ ប្រើ Web Audio API']
    }
  },
  {
    slug: 'farm-wars', menuOnly: true, cat: 'games', image: 'shots/farm-wars', kind: 'shot',
    live: 'https://rinrithyreach.github.io/farm-wars/', repo: 'https://github.com/rinrithyreach/farm-wars',
    tags: ['JavaScript', 'Canvas', 'Firebase'],
    title: { en: 'Uncle Farm Wars', km: 'ពូសុខ ការពារចម្ការ' },
    card: {
      en: 'A farm-defence game in Khmer: plant, harvest and sell by day, then drive wild animals off the crops by night, alone or with up to three friends.',
      km: 'ហ្គេមការពារចម្ការជាភាសាខ្មែរ៖ ពេលថ្ងៃដាំ ប្រមូល និងលក់ផល ពេលយប់ដេញសត្វព្រៃចេញពីដំណាំ លេងម្នាក់ឯង ឬជាមួយមិត្តរហូតដល់បីនាក់។'
    },
    need: {
      en: 'Few games speak Khmer or look like the Cambodian countryside. This one has sugar palms, kramas and Kampot pepper, and opens in the browser with nothing to install.',
      km: 'ហ្គេមជាភាសាខ្មែរ ឬមានទេសភាពស្រុកស្រែខ្មែរ នៅមានតិច។ ហ្គេមនេះមានដើមត្នោត ក្រមា និងម្រេចកំពត ហើយលេងក្នុងកម្មវិធីរុករកដោយមិនបាច់ដំឡើង។'
    },
    built: {
      en: ['Seven crops to grow and sell, from rice to Kampot pepper and durian', 'Eleven kinds of animal that raid the farm, and twelve weapons to drive them off', 'Fences, guard dogs, beehives and watchtowers from the market', 'Rooms for up to four players, joined with a 6-digit code or a link', 'Accounts that save the farm automatically and continue it on any device', 'Touch and keyboard controls, with every drawing and sound made in code'],
      km: ['ដំណាំ 7 មុខសម្រាប់ដាំ និងលក់ ចាប់ពីស្រូវ ដល់ម្រេចកំពត និងធុរេន', 'សត្វ 11 ប្រភេទដែលចូលបំផ្លាញចម្ការ និងអាវុធ 12 មុខសម្រាប់ដេញវា', 'របង ឆ្កែយាម សំបុកឃ្មុំ និងប៉មយាម ទិញពីផ្សារ', 'បន្ទប់លេងរហូតដល់ 4 នាក់ ចូលតាមលេខកូដ 6 ខ្ទង់ ឬតំណ', 'គណនីដែលរក្សាទុកចម្ការដោយស្វ័យប្រវត្តិ ហើយលេងបន្តបានលើគ្រប់ឧបករណ៍', 'លេងដោយប៉ះអេក្រង់ ឬក្តារចុច ហើយរូបគំនូរ និងសំឡេងទាំងអស់បង្កើតដោយកូដ']
    }
  },
  {
    slug: 'num2text', menuOnly: true, cat: 'games', image: 'shots/num2text', kind: 'shot',
    live: 'https://rinrithyreach.github.io/num2text/', repo: 'https://github.com/rinrithyreach/num2text',
    tags: ['JavaScript', 'HTML', 'CSS'],
    title: { en: 'Num2Text', km: 'Num2Text' },
    card: {
      en: 'A quick quiz for writing numbers as words and words as numbers, from 0 up to 999,999,999.',
      km: 'កម្រងសំណួរសរសេរលេខជាអក្សរ និងអក្សរជាលេខ ចាប់ពី 0 ដល់ 999,999,999។'
    },
    need: {
      en: 'Writing a large number in words is a skill people only notice when a cheque or a form asks for it. A short quiz makes it easy to practise.',
      km: 'ការសរសេរលេខធំជាអក្សរ ជាជំនាញដែលគេចាំបាច់ពេលបំពេញមូលប្បទានប័ត្រ ឬទម្រង់ផ្សេងៗ។ កម្រងសំណួរខ្លីជួយឱ្យហ្វឹកហាត់បានងាយ។'
    },
    built: {
      en: ['Two directions: numbers to words, and words to numbers', 'Four ranges, from 100 to 999,999,999', 'Score, streak and best streak', 'An optional timer and a dark theme', 'Playable from the keyboard with the Enter key'],
      km: ['លេងបានពីររបៀប៖ លេខទៅអក្សរ និងអក្សរទៅលេខ', 'កម្រិតលេខបួន ចាប់ពី 100 ដល់ 999,999,999', 'ពិន្ទុ ចំនួនត្រូវជាប់គ្នា និងកំណត់ត្រាល្អបំផុត', 'កម្មវិធីកំណត់ពេល និងផ្ទៃងងឹត', 'លេងដោយក្តារចុច ប្រើគ្រាប់ចុច Enter']
    }
  }
];

// Graphic design pieces. Add one by putting an image in img/design and a line here.
export const designs = [
  { image: 'design/super-mart-logo.webp', size: [1400, 1400],
    title: { en: 'Super Mart logo', km: 'ឡូហ្គោ Super Mart' },
    card: { en: 'Fruit, bread, fish and a bottle drawn as simple shapes, above a hand-lettered name.', km: 'រូបផ្លែឈើ នំប៉័ង ត្រី និងភេសជ្ជៈ គូរជារាងសាមញ្ញ ដាក់លើឈ្មោះសរសេរដៃ។' } },
  { image: 'design/premium-emporium-logo.webp', size: [1400, 1400],
    title: { en: 'Premium Emporium logo', km: 'ឡូហ្គោ Premium Emporium' },
    card: { en: 'A letter P folded into one continuous line, in a light blue gradient that holds up at small sizes.', km: 'អក្សរ P បត់ជាខ្សែបន្តតែមួយ ក្នុងពណ៌ខៀវស្រាល ដែលនៅតែច្បាស់ពេលតូច។' } }
];

export const categories = {
  web: { en: 'Web Development', km: 'អភិវឌ្ឍន៍គេហទំព័រ' },
  design: { en: 'Graphic Design', km: 'រចនាក្រាហ្វិក' },
  tools: { en: 'Tool', km: 'ឧបករណ៍' },
  games: { en: 'Game', km: 'ហ្គេម' }
};
