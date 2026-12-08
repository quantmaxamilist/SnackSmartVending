// VERBATIM COPY. Every sentence below is the business's own wording, from snacksmartvending.co.uk
// (home, /services/, /about/, /enquiries/, captured 8 Dec 2026) or their Instagram @snacksmartvending1.
// Do not rewrite. Interface labels (nav, buttons, "Call") live in the components, not here.
// One correction, flagged to the owner: the Services page said "Contact us at 7777777777", an unfilled
// placeholder; it is shown with their real number from the footer.

export const business = {
  name: 'Snack Smart Vending',
  legalName: 'Snack Smart Vending Ltd',
  companyNumber: '15553193', // Companies House: incorporated 11 March 2024
  phone: '07743 766429',
  phoneHref: 'tel:+447743766429',
  email: 'info@snacksmartvending.co.uk',
  instagram: 'https://www.instagram.com/snacksmartvending1',
  tiktok: 'https://www.tiktok.com/@snacksmartvending',
  // Instagram bio: "Area we cover is from London - Northampton."
  area: 'Area we cover is from London - Northampton.',
};

export const titles = {
  home: 'Home - Snack smart vending',
  services: 'Services - Snack smart vending',
  about: 'About - Snack smart vending',
  enquiries: 'Enquiries - Snack smart vending',
};

export const home = {
  intro: {
    heading: 'Snack Smart Vending – Providing Convenient Solutions for All Your Snacking Needs',
    body: 'Welcome to Snack Smart Vending, your one-stop solution for all your vending machine needs. We specialize in delivering convenient and hassle-free snacking solutions to a wide range of industries. As a leader in the vending industry, we are dedicated to providing high-quality, reliable, and innovative vending machines that offer a delightful snacking experience to your customers. Whether you own a small office, a retail store, or a fitness center, our vending machines are tailored to meet your unique requirements and ensure maximum customer satisfaction.',
    link: 'Learn About Our Services',
  },
  contact: {
    heading: 'Contact Snack Smart Vending Today',
    body: 'Ready to take your snacking experience to the next level? Contact Snack Smart Vending today to discuss your vending machine requirements. Our friendly and knowledgeable team is here to assist you and provide the best vending solutions for your business.',
    link: 'Get in Touch',
  },
  aboutLink: { heading: 'About Us', link: 'Learn More' },
  healthy: {
    heading: 'Smart Vending Machines for a Healthier Snacking Option',
    body: [
      'Welcome to Snack Smart Vending, the leading provider of state-of-the-art vending machines that offer a wide range of healthy and delicious snacks. Our mission is to revolutionize the way people snack, by providing convenient access to nutritious options that promote overall well-being. With our innovative vending solutions, you can make healthier choices without sacrificing taste or convenience.',
      'Our vending machines are carefully curated to offer an extensive selection of high-quality snacks that cater to various dietary preferences and restrictions. Whether you’re looking for gluten-free, vegan, or low-sugar options, we have you covered. We understand the importance of providing choices that meet everyone’s needs, so you can snack confidently knowing that you’re making a smart choice for your health.',
    ],
    // the three options named in their sentence above
    options: ['gluten-free', 'vegan', 'low-sugar'],
  },
};

export const about = {
  heading: 'About Snack Smart Vending',
  body: [
    'Snack Smart Vending is a provider of vending machines in the UK. We specialise in offering innovative vending solutions for businesses, schools, hospitals, and other public spaces. With a wide range of products, we are committed to providing convenient and reliable vending services to our customers.',
    'At Snack Smart Vending, we believe in delivering excellence. Our team is dedicated to ensuring that our vending machines are always fully stocked with a variety of snacks and beverages, including healthy options. We carefully curate our product selection to meet the diverse needs and preferences of our customers.',
    'Convenient and Reliable Vending Solutions, we make it easy for customers to quickly and effortlessly purchase their favorite snacks and drinks. Our machines are equipped with user-friendly interfaces and accept various payment methods, including cash, contactless cards, and mobile payments.',
  ],
  charity: {
    heading: 'Charity',
    body: 'At Snack Smart Vending we believe in giving back to the community and supporting causes that make a difference. That’s why we are proud to announce that a percentage of our earnings will be donated to Great Ormond Street Hospital.',
  },
};

// The services page, in its own order. `code` is an interface label (a vending selection code).
export const services = {
  heading: 'Vending Machine Solutions for Your Business',
  intro: [
    'At Snack Smart Vending, we provide vending machine solutions that are tailored to meet the unique needs of your business. Our machines are designed to offer a wide variety of snacks, beverages, and other products, ensuring that your employees, customers, or visitors always have access to the items they crave. With our reliable and efficient vending solutions, you can enhance the overall experience of your premises and create a convenient and enjoyable environment.',
    // placeholder number replaced with their real one (flagged)
    'To find out how our vending machine solutions can benefit your business, get in touch with us today. We offer flexible options to suit your requirements, whether you need a single machine or a complete vending system. Contact us at 07743 766429 to discuss your needs and get started with Snack Smart Vending.',
  ],
  items: [
    {
      slug: 'products', code: 'A1',
      heading: 'Vending Machine Products',
      body: 'At Snack Smart Vending we offer a wide range of high-quality snacks, beverages, and other vending machine products. Our selection includes popular brands, healthy options, and indulgent treats, ensuring that there is something for everyone. We continually update our product offerings based on customer preferences, so you can rest assured that our vending machines are stocked with the latest and most in-demand items.',
    },
    {
      slug: 'service', code: 'A2',
      heading: 'Convenient and Reliable Service',
      body: 'We pride ourselves on offering convenient and reliable service to our valued customers. Our team takes care of all aspects of vending machine management, including installation, stocking, and maintenance. You can rely on us to ensure that your machines are always filled with products and in optimal working condition. With our regular restocking and maintenance schedules, you can focus on your business while we take care of your vending needs.',
    },
    {
      slug: 'customisable', code: 'B1',
      heading: 'Customisable Vending Solutions',
      body: 'At Snack Smart Vending, we understand that every business is unique. That’s why we offer customisable vending solutions that can be tailored to suit your specific requirements. From the product selection to machine customisation, we work closely with you to create a vending experience that aligns with your brand and meets the preferences of your target audience. Enhance your customer or employee experience with a vending solution that reflects your business’s unique personality.',
    },
    {
      slug: 'repair', code: 'B2',
      heading: 'Reliable Vending Machine Repair Services',
      body: 'At Snack Smart Vending, we understand the importance of keeping your vending machines running smoothly. That’s why we offer reliable and efficient vending machine repair services. Our team of experienced technicians is trained to diagnose and fix a wide range of vending machine issues, ensuring minimal downtime for your business. Whether your machine is not dispensing products, experiencing electrical problems, or simply needs routine maintenance, you can rely on us to get it back up and running in no time.',
    },
    {
      slug: 'installation', code: 'C1',
      heading: 'Vending Machine Installation and Setup',
      body: 'Looking to add a vending machine to your business? Snack Smart Vending provides professional vending machine installation and setup services. Our team will carefully assess your space and recommend the best vending machine options for your needs. We will handle all aspects of the installation process, product stocking, and ensuring proper functionality. With our expertise, you can have a fully operational vending machine that is ready to serve your customers in no time.',
    },
  ],
};

export const enquiries = {
  heading: 'ENQUIRIES',
  body: 'Thank you for your interest in Snack Smart Vending. We are dedicated to providing high-quality vending solutions for businesses across various industries. If you are looking to enhance your workplace with our vending machines, simply fill out the form below and one of our knowledgeable representatives will be in touch with you shortly. Take the first step towards a convenient and delicious snacking experience with Snack Smart Vending.',
  fields: ['Name', 'Email', 'Phone', 'Enquiry'],
  consentLabel: 'By submitting this form, you agree to our terms and conditions and privacy policy.',
  consent: 'I have read and agree to the terms and conditions and privacy policy.',
  submit: 'Send request',
};

// Their own posts on Instagram (verbatim; emoji and hashtags left out).
export const instagram = {
  photo: {
    date: '16 June 2024',
    text: 'New site secured',
    caption: 'London Bellways home, located in the site canteen.',
  },
  reel: {
    date: '17 June 2024',
    machine: 'A lovely #necta Snakky Max Combo Snack and Drink Vending machine installed for Bellway Homes client in London sitting in there site canteen.',
    payment: 'Our machine has both cash and card option fitted with the Nayax VPOS Touch.',
  },
};

// Places and venue types named in their own copy (home, about, Instagram).
export const venues = ['Offices', 'Retail stores', 'Fitness centres', 'Schools', 'Hospitals', 'Site canteens'];
