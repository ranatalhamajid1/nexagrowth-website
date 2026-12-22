/** The 50 browser tools: names, plain descriptions and steps. */
export interface Tool { slug: string; group: string; name: string; text: string; steps: [string, string, string] }

export const TOOL_GROUPS = [
  { id: "seo", title: "SEO and social" },
  { id: "writing", title: "Writing" },
  { id: "urdu", title: "Urdu and words" },
  { id: "pdf", title: "PDF files" },
  { id: "image", title: "Images" },
  { id: "dev", title: "Code and design" },
  { id: "safety", title: "Passwords and hashes" },
  { id: "math", title: "Calculators" },
  { id: "daily", title: "Everyday" },
] as const;

export const TOOLS: Tool[] = [
  { slug: "meta-tag-generator", group: "seo", name: "Meta tag generator", text: "Write the title, description and social tags for a page, and see how the result looks in Google.", steps: ["Type your page title and description.", "Add the page link and an image link.", "Copy the tags into the head of your page."] },
  { slug: "slug-generator", group: "seo", name: "Slug generator", text: "Turn a page title into a short, clean link that people and search engines can read.", steps: ["Paste your title.", "Pick hyphens or underscores and set a length.", "Copy the slug."] },
  { slug: "ai-caption-generator", group: "seo", name: "Caption generator", text: "Get five caption ideas for Instagram, LinkedIn, TikTok or X, built from ready-made patterns for your topic.", steps: ["Enter your topic.", "Choose the platform and the tone.", "Copy the caption you like and add your own detail."] },
  { slug: "hashtag-generator", group: "seo", name: "Hashtag generator", text: "Build a starter list of hashtags from one keyword.", steps: ["Type one keyword.", "Read the list and drop tags that do not fit.", "Copy the rest."] },
  { slug: "word-counter", group: "writing", name: "Word counter", text: "Count words, characters, sentences and reading time while you type.", steps: ["Paste or type your text.", "Read the live counts.", "Change the text until it fits your limit."] },
  { slug: "case-converter", group: "writing", name: "Case converter", text: "Change text to upper case, lower case, title case, sentence case or camel case.", steps: ["Paste your text.", "Find the style you need.", "Copy that version."] },
  { slug: "fancy-text-generator", group: "writing", name: "Fancy text generator", text: "Turn plain text into Unicode styles, such as bold or script, for a social profile.", steps: ["Type your text.", "Pick a style.", "Copy and paste it into your profile."] },
  { slug: "lorem-ipsum-generator", group: "writing", name: "Lorem ipsum generator", text: "Make placeholder words, sentences or paragraphs for a layout.", steps: ["Choose words, sentences or paragraphs.", "Set the amount.", "Copy the text."] },
  { slug: "text-repeater", group: "writing", name: "Text repeater", text: "Repeat a word or a line up to 10,000 times with a divider you choose.", steps: ["Enter the text.", "Set the number and the divider.", "Copy the result."] },
  { slug: "text-to-binary", group: "writing", name: "Text to binary", text: "Change letters to binary code, or change binary code back to text.", steps: ["Choose the direction.", "Paste your text or code.", "Copy the result."] },
  { slug: "english-to-urdu", group: "urdu", name: "English to Urdu", text: "Look up common English words and phrases in Urdu script. It works word by word, so check full sentences.", steps: ["Type an English word or phrase.", "Read the Urdu text as you type.", "Copy it."] },
  { slug: "english-to-roman-urdu", group: "urdu", name: "English to Roman Urdu", text: "Change common English words into Roman Urdu. It works word by word, so check full sentences.", steps: ["Type in English.", "Read the Roman Urdu text.", "Copy it."] },
  { slug: "urdu-to-english", group: "urdu", name: "Urdu to English", text: "Look up the English meaning of common Urdu words in Urdu script.", steps: ["Type or paste Urdu text.", "Read the English words.", "Copy them."] },
  { slug: "roman-urdu-to-english", group: "urdu", name: "Roman Urdu to English", text: "Look up the English meaning of common Roman Urdu words.", steps: ["Type in Roman Urdu.", "Read the English words.", "Copy them."] },
  { slug: "urdu-keyboard", group: "urdu", name: "Urdu keyboard", text: "Type in Urdu script with an on-screen keyboard, then copy the text.", steps: ["Click or tap the letters.", "Use the space, enter and backspace keys.", "Copy your text."] },
  { slug: "text-translator", group: "urdu", name: "Word translator", text: "Look up common words across 14 languages. It is a small dictionary, not a full sentence translator.", steps: ["Choose the two languages.", "Type a common word.", "Copy the result."] },
  { slug: "image-to-pdf", group: "pdf", name: "Image to PDF", text: "Put JPG, PNG or WebP images into one PDF, one image per page.", steps: ["Add your images.", "Remove any you do not need.", "Convert and download the PDF."] },
  { slug: "pdf-merger", group: "pdf", name: "PDF merger", text: "Join several PDF files into one, inside your browser.", steps: ["Add your PDF files.", "Click Merge.", "Download the new file."] },
  { slug: "pdf-page-extractor", group: "pdf", name: "PDF page extractor", text: "Take the pages you need out of a PDF and save them as a new file.", steps: ["Add your PDF.", "Enter the page numbers.", "Click Extract and download."] },
  { slug: "pdf-compressor", group: "pdf", name: "PDF compressor", text: "Make some PDF files smaller by cleaning up their structure. Files full of photos may change very little.", steps: ["Add your PDF.", "Start the compression.", "Compare the size and download."] },
  { slug: "text-to-pdf", group: "pdf", name: "Text to PDF", text: "Turn plain text into a PDF. Long text runs onto new pages by itself.", steps: ["Paste your text.", "Choose the layout.", "Convert and download."] },
  { slug: "html-to-pdf", group: "pdf", name: "HTML to PDF", text: "Preview your HTML and save the page you see as a PDF.", steps: ["Paste your HTML.", "Check the preview.", "Convert and download."] },
  { slug: "image-compressor", group: "image", name: "Image compressor", text: "Make JPG, PNG or WebP images smaller with a quality slider.", steps: ["Add an image.", "Move the quality slider.", "Download the smaller file."] },
  { slug: "image-resizer", group: "image", name: "Image resizer", text: "Change the width and height of an image in pixels.", steps: ["Add an image.", "Enter the size and lock the shape if you want.", "Download the new file."] },
  { slug: "image-format-converter", group: "image", name: "Image format converter", text: "Change an image between JPG, PNG and WebP.", steps: ["Add an image.", "Choose the new format.", "Convert and download."] },
  { slug: "image-cropper", group: "image", name: "Image cropper", text: "Crop an image by hand or with a preset such as 1:1, 16:9 or 4:3.", steps: ["Add an image.", "Set the crop area.", "Crop and download."] },
  { slug: "screenshot-to-image", group: "image", name: "Screenshot tool", text: "Capture a browser tab, a window or your screen and save it as a PNG.", steps: ["Click the capture button.", "Choose a tab, a window or the screen.", "Save the picture."] },
  { slug: "json-formatter", group: "dev", name: "JSON formatter", text: "Make JSON easy to read, find errors or shrink it to one line.", steps: ["Paste your JSON.", "Click Beautify or Minify.", "Copy the result."] },
  { slug: "regex-tester", group: "dev", name: "Regex tester", text: "Test a JavaScript regular expression and see every match.", steps: ["Write your pattern.", "Set the flags.", "Paste text and check the matches."] },
  { slug: "base64-encoder-decoder", group: "dev", name: "Base64 encoder and decoder", text: "Change text to Base64, or change Base64 back to text.", steps: ["Choose Encode or Decode.", "Paste your text.", "Copy the result."] },
  { slug: "url-encoder-decoder", group: "dev", name: "URL encoder and decoder", text: "Make text safe for a link, or read an encoded link.", steps: ["Choose Encode or Decode.", "Paste your text or link.", "Copy the result."] },
  { slug: "html-minifier", group: "dev", name: "HTML minifier", text: "Remove comments and extra spaces from HTML.", steps: ["Paste your HTML.", "Check the smaller version.", "Copy it."] },
  { slug: "css-minifier", group: "dev", name: "CSS minifier", text: "Remove comments and extra spaces from CSS.", steps: ["Paste your CSS.", "Check the smaller version.", "Copy it."] },
  { slug: "css-gradient-generator", group: "dev", name: "CSS gradient generator", text: "Design a linear or radial gradient and copy the CSS.", steps: ["Choose the type and direction.", "Set your colours and stops.", "Copy the CSS."] },
  { slug: "color-picker", group: "dev", name: "Color picker", text: "Pick a colour and copy its HEX, RGB and HSL values.", steps: ["Pick a colour or type a HEX code.", "See the matching colour values.", "Copy the one you need."] },
  { slug: "uuid-generator", group: "dev", name: "UUID generator", text: "Make one or many random version 4 UUIDs.", steps: ["Set how many you need.", "Choose upper or lower case.", "Copy the list."] },
  { slug: "password-generator", group: "safety", name: "Password generator", text: "Make a strong random password in your browser. We never see it.", steps: ["Set the length.", "Choose letters, numbers and symbols.", "Copy it into your password manager."] },
  { slug: "md5-hash-generator", group: "safety", name: "MD5 hash generator", text: "Make an MD5 checksum from text. Use it to compare text, not to protect passwords.", steps: ["Paste your text.", "Read the 32-character hash.", "Copy it."] },
  { slug: "sha256-hash-generator", group: "safety", name: "SHA-256 hash generator", text: "Make a SHA-256 checksum from any text.", steps: ["Paste your text.", "Read the 64-character hash.", "Copy it."] },
  { slug: "emi-calculator", group: "math", name: "Loan EMI calculator", text: "Work out the monthly payment, the total interest and the total cost of a loan.", steps: ["Enter the loan amount.", "Set the yearly rate and the time.", "Read the monthly payment."] },
  { slug: "percentage-calculator", group: "math", name: "Percentage calculator", text: "Find a percentage, a share or the change between two numbers.", steps: ["Choose the kind of sum.", "Enter your numbers.", "Read the answer."] },
  { slug: "discount-calculator", group: "math", name: "Discount calculator", text: "Find the sale price and the saving, with tax if you need it.", steps: ["Enter the price.", "Enter the discount and the tax.", "Read the final price."] },
  { slug: "tip-calculator", group: "math", name: "Tip calculator", text: "Add a tip and split the bill between people.", steps: ["Enter the bill.", "Choose the tip and the number of people.", "Read the share for each person."] },
  { slug: "unit-converter", group: "math", name: "Unit converter", text: "Change length, weight and temperature between metric and imperial units.", steps: ["Choose what to measure.", "Pick the two units.", "Enter a number and read the result."] },
  { slug: "age-calculator", group: "math", name: "Age calculator", text: "Find an exact age in years, months and days on any date.", steps: ["Pick the date of birth.", "Change the second date if you need to.", "Read the age."] },
  { slug: "date-difference-calculator", group: "math", name: "Date difference calculator", text: "Count the days, weeks, months and years between two dates.", steps: ["Pick the first date.", "Pick the second date.", "Read the difference."] },
  { slug: "bmi-calculator", group: "math", name: "BMI calculator", text: "Work out body mass index from height and weight. It is a rough guide, not medical advice.", steps: ["Enter your weight.", "Enter your height.", "Read the number and its range."] },
  { slug: "qr-code-generator", group: "daily", name: "QR code generator", text: "Make a QR code for a link, a message or a phone number and save it as a PNG.", steps: ["Paste a link or type your text.", "Choose the size and colours. Keep it dark on light.", "Download the PNG and test it with your phone."] },
  { slug: "countdown-timer", group: "daily", name: "Countdown timer", text: "Set a timer with a clear display and a sound at the end.", steps: ["Set the time.", "Press start.", "Wait for the sound."] },
  { slug: "invoice-generator", group: "daily", name: "Invoice generator", text: "Fill in an invoice, add your items and save it as a PDF.", steps: ["Enter your details and the client’s.", "Add each item and price.", "Save the invoice as a PDF."] },
];

export const TOOL_FAQS: Record<string, { question: string; answer: string }[]> = {
  "qr-code-generator": [
    { question: "Do QR codes made here expire?", answer: "No. The link or text is stored inside the picture itself, so there is nothing to switch off or renew. A code stops being useful only if the page it points to moves. Print a test copy, scan it with two phones, and keep the link short so the code stays easy to read." },
    { question: "Which colours work best for a QR code?", answer: "Use a dark code on a light background, and leave the empty border around it. Phone cameras look for that contrast. Light codes on dark backgrounds often fail. If you want brand colours, choose a very dark shade for the code and test it in dim light before you print." },
  ],
  "word-counter": [
    { question: "How is reading time worked out?", answer: "The tool counts your words and divides them by 200, which is a common reading speed for adults. A text of 1,000 words shows about five minutes. Technical text takes longer, and people skim web pages, so use the number as a guide for planning and not as an exact time." },
  ],
  "meta-tag-generator": [
    { question: "What are meta tags?", answer: "Meta tags are short lines of code in the head of a page. They give search engines and social apps the title, the description and the preview image. Visitors do not see them on the page itself. Clear titles and descriptions help people choose your link when it appears next to others." },
  ],
  "slug-generator": [
    { question: "Why use hyphens in a URL slug?", answer: "Google reads a hyphen as a space between words, so seo-tips means “seo” and “tips”. An underscore can join the words into one. Hyphens are also easier to read when a link is shared. Keep the slug to three to five clear words and drop small words such as “the”." },
  ],
  "emi-calculator": [
    { question: "What does EMI mean?", answer: "EMI stands for equated monthly instalment. It is the fixed amount you pay a lender each month until a loan is finished. Each payment covers part of the loan and part of the interest. A longer loan makes the monthly payment smaller, but you pay more interest in total by the end." },
  ],
  "password-generator": [
    { question: "How long should a password be?", answer: "Use at least 16 characters for important accounts such as email and banking, and never use the same password twice. Length matters more than odd symbols. This tool makes the password on your own device with your browser’s secure random function, so it is not sent to us. Save it in a password manager." },
  ],
  "bmi-calculator": [
    { question: "What is a healthy BMI for adults?", answer: "For most adults, a BMI from 18.5 to 24.9 is called the healthy range. The number uses only height and weight, so it does not see muscle, age or body shape. Children need a different chart. Treat the result as a starting point and speak to a doctor about your own health." },
  ],
};

export const getTool = (slug: string) => TOOLS.find((t) => t.slug === slug) ?? null;
