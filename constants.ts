import { Orphanage, DonationType } from './types';

export const APP_NAME = "HopeConnect";

export const FALLBACK_ORPHANAGES: Orphanage[] = [
  {
    id: '1',
    name: 'Udaan Foundation',
    location: 'Bikaner',
    address: 'Sector 5, Jai Narayan Vyas Colony, Bikaner, Rajasthan',
    childCount: 45,
    description: 'A dedicated home providing shelter, education, and vocational training to orphaned children in Bikaner.',
    imageUrl: 'https://picsum.photos/id/10/800/600',
    urgentNeeds: [
      { item: 'Winter Sweaters', quantity: '50 pcs', urgency: 'High' },
      { item: 'Rice Bags (25kg)', quantity: '10 bags', urgency: 'Medium' }
    ],
    history: 'Founded in 2012 by local social workers to support street children.',
    contactEmail: 'help@bikaner.org',
    contactPhone: '+91 95115 13496',
    foundedYear: 2012,
    minAge: 2,
    maxAge: 15
  },
  {
    id: '2',
    name: 'Aashray Bal Bhavan',
    location: 'Mumbai',
    address: 'Plot 42, Andheri West, Mumbai, Maharashtra',
    childCount: 80,
    description: 'Providing holistic care and rehabilitation for abandoned children in the heart of Mumbai.',
    imageUrl: 'https://picsum.photos/id/20/800/600',
    urgentNeeds: [
      { item: 'School Notebooks', quantity: '200 pcs', urgency: 'High' },
      { item: 'Cooking Oil', quantity: '50 Liters', urgency: 'High' }
    ],
    history: 'Established in 1998, focused on reintegrating children into society.',
    contactEmail: 'contact@aashraymumbai.org',
    contactPhone: '+91 22 2600 5555',
    foundedYear: 1998,
    minAge: 2,
    maxAge: 15
  },
  {
    id: '3',
    name: 'Kilkari Rainbow Home',
    location: 'Delhi',
    address: 'Kashmere Gate, Old Delhi, Delhi',
    childCount: 120,
    description: 'A comprehensive residential care center for girls focusing on education and health.',
    imageUrl: 'https://picsum.photos/id/30/800/600',
    urgentNeeds: [
      { item: 'Bed Sheets', quantity: '50 sets', urgency: 'Medium' },
      { item: 'Pulses (Dal)', quantity: '100 kg', urgency: 'High' }
    ],
    history: 'Part of a national network started in 2005 to protect street children.',
    contactEmail: 'info@kilkaridelhi.org',
    contactPhone: '+91 11 2300 4444',
    foundedYear: 2005,
    minAge: 1,
    maxAge: 14
  },
  {
    id: '4',
    name: 'Sunshine Haven',
    location: 'New York',
    address: '123 Maple Ave, Brooklyn, NY',
    childCount: 45,
    description: 'A loving home for children aged 5-12, focusing on arts and education.',
    imageUrl: 'https://picsum.photos/id/40/800/600',
    urgentNeeds: [
      { item: 'Winter Jackets', quantity: '20 pcs', urgency: 'High' },
      { item: 'Math Textbooks', quantity: '15 sets', urgency: 'Medium' }
    ],
    history: 'Founded in 1995 by local teachers to support displaced youth.',
    contactEmail: 'contact@sunshinehaven.org',
    contactPhone: '+1 555-0101',
    foundedYear: 1995,
    minAge: 3,
    maxAge: 14
  },
  {
  id: '5',
  name: 'Shanti Children Home',
  location: 'Bikaner',
  address: 'Near Station Road, Bikaner, Rajasthan',
  childCount: 60,
  description: 'A community-supported orphanage offering education, nutrition, and healthcare to children in need.',
  imageUrl: 'https://picsum.photos/id/50/800/600',
  urgentNeeds: [
    { item: 'Milk Packets', quantity: '80 Liters', urgency: 'High' },
    { item: 'Blankets', quantity: '40 pcs', urgency: 'Medium' }
  ],
  history: 'Started in 2010 by local NGOs to provide safe shelter for abandoned children.',
  contactEmail: 'support@shantihome.org',
  contactPhone: '+91 98290 11223',
  foundedYear: 2010,
    minAge: 3,
    maxAge: 18
},
{
  id: '6',
  name: 'Bal Jeevan Care Center',
  location: 'Bikaner',
  address: 'Ward 12, Shiv Bari Road, Bikaner, Rajasthan',
  childCount: 35,
  description: 'Focused on holistic development, this center provides medical care, education, and emotional support.',
  imageUrl: 'https://picsum.photos/id/60/800/600',
  urgentNeeds: [
    { item: 'Stationery Kits', quantity: '60 sets', urgency: 'High' },
    { item: 'First Aid Kits', quantity: '10 kits', urgency: 'Low' }
  ],
  history: 'Established in 2008 with the mission of uplifting orphaned children.',
  contactEmail: 'info@baljeevancare.org',
  contactPhone: '+91 99281 22011',
  foundedYear: 2008,
    minAge: 5,
    maxAge: 16
},
{
  id: '7',
  name: 'Nirmal Bal Ashram',
  location: 'Bikaner',
  address: 'Rampura Colony, Bikaner, Rajasthan',
  childCount: 90,
  description: 'A safe home for children, emphasizing nutrition, discipline, and educational growth.',
  imageUrl: 'https://picsum.photos/id/70/800/600',
  urgentNeeds: [
    { item: 'Toiletry Kits', quantity: '100 pcs', urgency: 'High' },
    { item: 'Sports Equipment', quantity: '20 sets', urgency: 'Medium' }
  ],
  history: 'Founded in 2001 by social activists to support underprivileged children.',
  contactEmail: 'care@nirmalashram.org',
  contactPhone: '+91 99290 44551',
  foundedYear: 2001,
    minAge: 4,
    maxAge: 16
},
{
  id: '8',
  name: 'Aarohan Children Support Center',
  location: 'Bikaner',
  address: 'Rani Bazaar, Bikaner, Rajasthan',
  childCount: 50,
  description: 'Providing shelter and learning opportunities to orphaned children with focus on digital education.',
  imageUrl: 'https://picsum.photos/id/80/800/600',
  urgentNeeds: [
    { item: 'Laptops/Tablets', quantity: '10 pcs', urgency: 'High' },
    { item: 'School Uniforms', quantity: '50 sets', urgency: 'Medium' }
  ],
  history: 'Started in 2015 to improve educational access for disadvantaged kids.',
  contactEmail: 'contact@aarohanbikaner.org',
  contactPhone: '+91 97856 33110',
  foundedYear: 2015,
    minAge: 3,
    maxAge: 17
},
{
  id: '9',
  name: 'Sri Ram Children Home',
  location: 'Jaipur',
  address: 'Vaishali Nagar, Jaipur, Rajasthan',
  childCount: 70,
  description: 'A safe and nurturing home providing education, shelter, and healthcare services.',
  imageUrl: 'https://picsum.photos/id/101/800/600',
  urgentNeeds: [
    { item: 'Medicines', quantity: '20 kits', urgency: 'High' },
    { item: 'Rice Bags (20kg)', quantity: '10 bags', urgency: 'Medium' }
  ],
  history: 'Founded in 2003 to support underprivileged children in Jaipur.',
  contactEmail: 'contact@sriramhome.org',
  contactPhone: '+91 99888 11223',
  foundedYear: 2003,
    minAge: 6,
    maxAge: 16
},
{
  id: '10',
  name: 'Anand Ashram',
  location: 'Chennai',
  address: 'T Nagar, Chennai, Tamil Nadu',
  childCount: 85,
  description: 'A long-standing institution focused on rehabilitation and education.',
  imageUrl: 'https://picsum.photos/id/102/800/600',
  urgentNeeds: [
    { item: 'Toiletries', quantity: '100 sets', urgency: 'High' },
    { item: 'Notebooks', quantity: '150 pcs', urgency: 'Low' }
  ],
  history: 'Running since 1985 and providing a home-like environment to kids.',
  contactEmail: 'help@anandashram.in',
  contactPhone: '+91 98408 55221',
  foundedYear: 1985,
    minAge: 2,
    maxAge: 18
},
{
  id: '11',
  name: 'Asha Kiran Home',
  location: 'Bengaluru',
  address: 'Whitefield, Bengaluru, Karnataka',
  childCount: 65,
  description: 'A modern care center for orphans focusing on digital education.',
  imageUrl: 'https://picsum.photos/id/103/800/600',
  urgentNeeds: [
    { item: 'Tablets', quantity: '15 pcs', urgency: 'High' },
    { item: 'School Shoes', quantity: '60 pairs', urgency: 'Medium' }
  ],
  history: 'Founded in 2010 by tech professionals.',
  contactEmail: 'info@ashakiran.org',
  contactPhone: '+91 90088 44112',
  foundedYear: 2010,
    minAge: 6,
    maxAge: 15
},
{
  id: '12',
  name: 'Bal Suraksha Shelter',
  location: 'Pune',
  address: 'Shivaji Nagar, Pune, Maharashtra',
  childCount: 55,
  description: 'Shelter providing quality education and emotional support.',
  imageUrl: 'https://picsum.photos/id/104/800/600',
  urgentNeeds: [
    { item: 'Milk Powder', quantity: '30 boxes', urgency: 'High' },
    { item: 'Bedsheets', quantity: '40 pcs', urgency: 'Low' }
  ],
  history: 'Started in 2007 to support homeless children.',
  contactEmail: 'support@balsuraksha.org',
  contactPhone: '+91 98909 77221',
  foundedYear: 2007,
    minAge: 6,
    maxAge: 14
},
{
  id: '13',
  name: 'Nava Jyoti Children Center',
  location: 'Hyderabad',
  address: 'Banjara Hills, Hyderabad, Telangana',
  childCount: 110,
  description: 'A home focusing on vocational training and literacy.',
  imageUrl: 'https://picsum.photos/id/105/800/600',
  urgentNeeds: [
    { item: 'Vegetables', quantity: '150 kg', urgency: 'Medium' },
    { item: 'Uniforms', quantity: '120 sets', urgency: 'High' }
  ],
  history: 'Established in 2001 for street children.',
  contactEmail: 'hello@navajyoti.org',
  contactPhone: '+91 97000 33112',
  foundedYear: 2001,
    minAge: 2,
    maxAge: 18
},
{
  id: '14',
  name: 'Mother Grace Home',
  location: 'Kolkata',
  address: 'Salt Lake City, Kolkata, West Bengal',
  childCount: 95,
  description: 'Rehabilitation and education-focused home for abandoned children.',
  imageUrl: 'https://picsum.photos/id/106/800/600',
  urgentNeeds: [
    { item: 'Cooking Oil', quantity: '60 liters', urgency: 'High' },
    { item: 'Pens & Pencils', quantity: '200 pcs', urgency: 'Low' }
  ],
  history: 'Started in 1999 and expanded to multiple units.',
  contactEmail: 'care@mothergrace.org',
  contactPhone: '+91 90510 22991',
  foundedYear: 1999,
    minAge: 6,
    maxAge: 17
},
{
  id: '15',
  name: 'Sunrise Child Center',
  location: 'Lucknow',
  address: 'Aliganj, Lucknow, Uttar Pradesh',
  childCount: 40,
  description: 'A home emphasizing early childhood development and schooling.',
  imageUrl: 'https://picsum.photos/id/107/800/600',
  urgentNeeds: [
    { item: 'Colouring Books', quantity: '80 pcs', urgency: 'Medium' },
    { item: 'Warm Clothes', quantity: '50 pcs', urgency: 'High' }
  ],
  history: 'Opened in 2014 with community funding.',
  contactEmail: 'sunrise@childcenter.in',
  contactPhone: '+91 88900 11881',
  foundedYear: 2014,
    minAge: 2,
    maxAge: 16
},
{
  id: '16',
  name: 'Sahyog Bal Bhavan',
  location: 'Indore',
  address: 'Rajwada, Indore, Madhya Pradesh',
  childCount: 120,
  description: 'One of the largest homes in Indore providing academic and health services.',
  imageUrl: 'https://picsum.photos/id/108/800/600',
  urgentNeeds: [
    { item: 'Rice Bags (25kg)', quantity: '20 bags', urgency: 'High' },
    { item: 'Toilet Cleaners', quantity: '30 bottles', urgency: 'Low' }
  ],
  history: 'Running since 1990 across multiple districts.',
  contactEmail: 'info@sahyog.org',
  contactPhone: '+91 87120 55112',
  foundedYear: 1990,
    minAge: 2,
    maxAge: 17
},
{
  id: '17',
  name: 'Little Hearts Home',
  location: 'Goa',
  address: 'Panaji, North Goa',
  childCount: 30,
  description: 'A scenic home providing creative arts and music education.',
  imageUrl: 'https://picsum.photos/id/109/800/600',
  urgentNeeds: [
    { item: 'Music Instruments', quantity: '10 pcs', urgency: 'Medium' },
    { item: 'Fruits', quantity: '50 kg', urgency: 'High' }
  ],
  history: 'Established in 2012 to help coastal region orphans.',
  contactEmail: 'contact@littlehearts.org',
  contactPhone: '+91 88061 22112',
  foundedYear: 2012,
    minAge: 3,
    maxAge: 18
},
{
  id: '18',
  name: 'St. Xavier Children Home',
  location: 'Kerala',
  address: 'Ernakulam, Kochi, Kerala',
  childCount: 75,
  description: 'A Christian missionary-run home focusing on values and literacy.',
  imageUrl: 'https://picsum.photos/id/110/800/600',
  urgentNeeds: [
    { item: 'Sanitary Napkins', quantity: '100 packs', urgency: 'High' },
    { item: 'Textbooks', quantity: '40 sets', urgency: 'Medium' }
  ],
  history: 'Operational since 1988.',
  contactEmail: 'stxavier@childrenhome.in',
  contactPhone: '+91 94470 55221',
  foundedYear: 1988,
    minAge: 6,
    maxAge: 18
},
{
  id: '19',
  name: 'Harmony Shelter Home',
  location: 'Ahmedabad',
  address: 'Navrangpura, Ahmedabad, Gujarat',
  childCount: 90,
  description: 'Shelter with technology-assisted learning.',
  imageUrl: 'https://picsum.photos/id/111/800/600',
  urgentNeeds: [
    { item: 'Laptops', quantity: '8 pcs', urgency: 'High' },
    { item: 'Mattresses', quantity: '40 pcs', urgency: 'Low' }
  ],
  history: 'Founded in 2005 by IT professionals.',
  contactEmail: 'help@harmonykids.org',
  contactPhone: '+91 93270 91881',
  foundedYear: 2005,
    minAge: 2,
    maxAge: 18
},
{
  id: '20',
  name: 'Future Care Children Home',
  location: 'Nagpur',
  address: 'Dharampeth, Nagpur, Maharashtra',
  childCount: 55,
  description: 'Focuses on leadership training and STEM education.',
  imageUrl: 'https://picsum.photos/id/112/800/600',
  urgentNeeds: [
    { item: 'Science Kits', quantity: '25 sets', urgency: 'Medium' },
    { item: 'Dry Fruits', quantity: '20 kg', urgency: 'High' }
  ],
  history: 'Started in 2016 by local professors.',
  contactEmail: 'futurecare@ngo.org',
  contactPhone: '+91 90902 11771',
  foundedYear: 2016,
    minAge: 3,
    maxAge: 17
},
{
  id: '21',
  name: 'Bright Future Orphanage',
  location: 'Surat',
  address: 'Adajan Road, Surat, Gujarat',
  childCount: 62,
  description: 'A community-supported home focusing on academics and hygiene.',
  imageUrl: 'https://picsum.photos/id/113/800/600',
  urgentNeeds: [
    { item: 'Toothpaste', quantity: '60 pcs', urgency: 'High' },
    { item: 'Rice Bags (25kg)', quantity: '6 bags', urgency: 'Medium' }
  ],
  history: 'Founded in 2011 by city volunteers.',
  contactEmail: 'contact@brightfuture.org',
  contactPhone: '+91 98989 23232',
  foundedYear: 2011,
    minAge: 6,
    maxAge: 17
},
{
  id: '22',
  name: 'New Life Care Home',
  location: 'Patna',
  address: 'Kankarbagh, Patna, Bihar',
  childCount: 80,
  description: 'Provides primary education and meals to rescued children.',
  imageUrl: 'https://picsum.photos/id/114/800/600',
  urgentNeeds: [
    { item: 'Notebooks', quantity: '200 pcs', urgency: 'High' },
    { item: 'Detergent', quantity: '25 kg', urgency: 'Low' }
  ],
  history: 'Started in 2009 to support urban slum children.',
  contactEmail: 'help@newlifecare.org',
  contactPhone: '+91 91220 44112',
  foundedYear: 2009,
    minAge: 1,
    maxAge: 18
},
{
  id: '23',
  name: 'Smile Foundation Home',
  location: 'Chandigarh',
  address: 'Sector 45, Chandigarh',
  childCount: 52,
  description: 'A well-managed care center with a strong emphasis on discipline and creativity.',
  imageUrl: 'https://picsum.photos/id/115/800/600',
  urgentNeeds: [
    { item: 'Warm Blankets', quantity: '55 pcs', urgency: 'High' },
    { item: 'Vegetables', quantity: '100 kg', urgency: 'Medium' }
  ],
  history: 'Operational since 2013.',
  contactEmail: 'support@smilehome.in',
  contactPhone: '+91 99888 45231',
  foundedYear: 2013,
    minAge: 3,
    maxAge: 15
},
{
  id: '24',
  name: 'Global Care Children Home',
  location: 'Dehradun',
  address: 'Rajpur Road, Dehradun, Uttarakhand',
  childCount: 40,
  description: 'A clean and green environment for children with modern facilities.',
  imageUrl: 'https://picsum.photos/id/116/800/600',
  urgentNeeds: [
    { item: 'Mosquito Nets', quantity: '45 pcs', urgency: 'High' },
    { item: 'Books', quantity: '60 pcs', urgency: 'Low' }
  ],
  history: 'Started in 2010 by Himalayan relief volunteers.',
  contactEmail: 'info@globalcare.org',
  contactPhone: '+91 97200 11881',
  foundedYear: 2010,
    minAge: 2,
    maxAge: 15
},
{
  id: '25',
  name: 'Sweet Home Orphanage',
  location: 'Ranchi',
  address: 'Lalpur, Ranchi, Jharkhand',
  childCount: 75,
  description: 'A safe haven offering nutritious meals and primary education.',
  imageUrl: 'https://picsum.photos/id/117/800/600',
  urgentNeeds: [
    { item: 'Milk Packets', quantity: '100 liters', urgency: 'High' },
    { item: 'Pulses (Dal)', quantity: '50 kg', urgency: 'Medium' }
  ],
  history: 'Founded in 1995 by a women-led NGO.',
  contactEmail: 'contact@sweethome.org',
  contactPhone: '+91 94311 55221',
  foundedYear: 1995,
    minAge: 5,
    maxAge: 16
},
{
  id: '26',
  name: 'Hope Valley Shelter',
  location: 'Guwahati',
  address: 'Beltola, Guwahati, Assam',
  childCount: 68,
  description: 'Works to provide rehabilitation and emotional strength to children.',
  imageUrl: 'https://picsum.photos/id/118/800/600',
  urgentNeeds: [
    { item: 'School Bags', quantity: '70 pcs', urgency: 'High' },
    { item: 'Cooking Oil', quantity: '50 liters', urgency: 'Low' }
  ],
  history: 'Started in 2008 for northeastern region kids.',
  contactEmail: 'support@hopevalley.in',
  contactPhone: '+91 97060 77112',
  foundedYear: 2008,
    minAge: 5,
    maxAge: 14
},
{
  id: '27',
  name: 'Rainbow Care Home',
  location: 'Bhubaneswar',
  address: 'Nayapalli, Bhubaneswar, Odisha',
  childCount: 58,
  description: 'A joyful home focusing on personality development and values.',
  imageUrl: 'https://picsum.photos/id/119/800/600',
  urgentNeeds: [
    { item: 'Sports Shoes', quantity: '40 pairs', urgency: 'Medium' },
    { item: 'Rice Bags (20kg)', quantity: '8 bags', urgency: 'High' }
  ],
  history: 'Established in 2006.',
  contactEmail: 'info@rainbowcare.org',
  contactPhone: '+91 88844 66221',
  foundedYear: 2006,
    minAge: 5,
    maxAge: 14
},
{
  id: '28',
  name: 'Sanjeevani Bal Ghar',
  location: 'Jodhpur',
  address: 'Pal Road, Jodhpur, Rajasthan',
  childCount: 85,
  description: 'A major orphanage offering schooling, music, and crafts.',
  imageUrl: 'https://picsum.photos/id/120/800/600',
  urgentNeeds: [
    { item: 'Craft Materials', quantity: '100 sets', urgency: 'Low' },
    { item: 'Wheat Flour', quantity: '150 kg', urgency: 'High' }
  ],
  history: 'Started in 1990.',
  contactEmail: 'contact@sanjeevanighar.org',
  contactPhone: '+91 97855 11221',
  foundedYear: 1990,
    minAge: 5,
    maxAge: 17
},
{
  id: '29',
  name: 'Amar Jyoti Children Home',
  location: 'Raipur',
  address: 'Civil Lines, Raipur, Chhattisgarh',
  childCount: 72,
  description: 'A clean and modern facility providing education and nutritious meals.',
  imageUrl: 'https://picsum.photos/id/121/800/600',
  urgentNeeds: [
    { item: 'Toiletry Kits', quantity: '80 pcs', urgency: 'High' },
    { item: 'Stationery', quantity: '120 pcs', urgency: 'Medium' }
  ],
  history: 'Founded in 2004 by Raipur social workers.',
  contactEmail: 'info@amarjyoti.org',
  contactPhone: '+91 77730 55211',
  foundedYear: 2004,
    minAge: 5,
    maxAge: 18
},
{
  id: '30',
  name: 'Bal Uday Foundation',
  location: 'Shimla',
  address: 'Mall Road, Shimla, Himachal Pradesh',
  childCount: 45,
  description: 'Mountain-region home providing warm shelter and learning.',
  imageUrl: 'https://picsum.photos/id/122/800/600',
  urgentNeeds: [
    { item: 'Winter Jackets', quantity: '45 pcs', urgency: 'High' },
    { item: 'Notebooks', quantity: '90 pcs', urgency: 'Low' }
  ],
  history: 'Running since 1992.',
  contactEmail: 'help@baluday.org',
  contactPhone: '+91 98050 88771',
  foundedYear: 1992,
    minAge: 4,
    maxAge: 14
},
{
  id: '31',
  name: 'Greenleaf Children Home',
  location: 'Nashik',
  address: 'College Road, Nashik, Maharashtra',
  childCount: 60,
  description: 'Eco-friendly orphanage encouraging gardening for kids.',
  imageUrl: 'https://picsum.photos/id/123/800/600',
  urgentNeeds: [
    { item: 'Seeds Packets', quantity: '50 pcs', urgency: 'Low' },
    { item: 'Protein Powder', quantity: '20 jars', urgency: 'High' }
  ],
  history: 'Founded in 2015.',
  contactEmail: 'care@greenleaf.org',
  contactPhone: '+91 90960 22112',
  foundedYear: 2015,
    minAge: 4,
    maxAge: 15
},
{
  id: '32',
  name: 'Disha Child Care Center',
  location: 'Kanpur',
  address: 'Arya Nagar, Kanpur, Uttar Pradesh',
  childCount: 90,
  description: 'A safe shelter with skill development programs.',
  imageUrl: 'https://picsum.photos/id/124/800/600',
  urgentNeeds: [
    { item: 'Handwash Bottles', quantity: '50 pcs', urgency: 'High' },
    { item: 'School Uniforms', quantity: '80 sets', urgency: 'Medium' }
  ],
  history: 'Established in 2007.',
  contactEmail: 'info@dishacare.org',
  contactPhone: '+91 98890 22119',
  foundedYear: 2007,
    minAge: 5,
    maxAge: 15
},
{
  id: '33',
  name: 'Maa Tara Home',
  location: 'Varanasi',
  address: 'Sigra, Varanasi, Uttar Pradesh',
  childCount: 78,
  description: 'Traditional NGO-run home providing spiritual and educational growth.',
  imageUrl: 'https://picsum.photos/id/125/800/600',
  urgentNeeds: [
    { item: 'Ration Kits', quantity: '70 packs', urgency: 'High' },
    { item: 'Study Lamps', quantity: '30 pcs', urgency: 'Low' }
  ],
  history: 'Started in 1980.',
  contactEmail: 'contact@maatarahome.in',
  contactPhone: '+91 97970 55411',
  foundedYear: 1980,
    minAge: 5,
    maxAge: 15
},
{
  id: '34',
  name: 'Helping Hands Children Home',
  location: 'Mysuru',
  address: 'Vijayanagar, Mysuru, Karnataka',
  childCount: 50,
  description: 'Kids-focused home providing meditation & health routines.',
  imageUrl: 'https://picsum.photos/id/126/800/600',
  urgentNeeds: [
    { item: 'Fruits', quantity: '80 kg', urgency: 'Medium' },
    { item: 'Bedsheets', quantity: '40 pcs', urgency: 'Low' }
  ],
  history: 'Founded in 2017.',
  contactEmail: 'help@helpinghands.org',
  contactPhone: '+91 94808 66221',
  foundedYear: 2017,
    minAge: 4,
    maxAge: 15
},
{
  id: '35',
  name: 'Shubham Care Home',
  location: 'Coimbatore',
  address: 'Gandhipuram, Coimbatore, Tamil Nadu',
  childCount: 65,
  description: 'A modern home promoting health and hygiene education.',
  imageUrl: 'https://picsum.photos/id/127/800/600',
  urgentNeeds: [
    { item: 'Soaps', quantity: '120 pcs', urgency: 'High' },
    { item: 'Cooking Spices', quantity: '20 kg', urgency: 'Medium' }
  ],
  history: 'Started in 1998.',
  contactEmail: 'info@shubhamcare.org',
  contactPhone: '+91 99620 22119',
  foundedYear: 1998,
    minAge: 4,
    maxAge: 18
},
{
  id: '36',
  name: 'Grace Children Home',
  location: 'Madurai',
  address: 'Anna Nagar, Madurai, Tamil Nadu',
  childCount: 42,
  description: 'Providing educational support and cultural activities.',
  imageUrl: 'https://picsum.photos/id/128/800/600',
  urgentNeeds: [
    { item: 'Notebooks', quantity: '120 pcs', urgency: 'Medium' },
    { item: 'Cooking Oil', quantity: '40 liters', urgency: 'High' }
  ],
  history: 'Established in 2012.',
  contactEmail: 'grace@carehome.in',
  contactPhone: '+91 94430 55221',
  foundedYear: 2012,
    minAge: 3,
    maxAge: 16
},
{
  id: '37',
  name: 'Kids Shelter Trust',
  location: 'Trivandrum',
  address: 'Technopark Road, Trivandrum, Kerala',
  childCount: 58,
  description: 'A digital learning-focused children home.',
  imageUrl: 'https://picsum.photos/id/129/800/600',
  urgentNeeds: [
    { item: 'Headphones', quantity: '20 pcs', urgency: 'Medium' },
    { item: 'Lentils', quantity: '70 kg', urgency: 'High' }
  ],
  history: 'Founded in 2013.',
  contactEmail: 'support@kidstrust.org',
  contactPhone: '+91 96333 22111',
  foundedYear: 2013,
    minAge: 4,
    maxAge: 18
},
{
  id: '38',
  name: 'Bal Snehalaya',
  location: 'Aurangabad',
  address: 'CIDCO Road, Aurangabad, Maharashtra',
  childCount: 90,
  description: 'Large orphanage serving children from rural areas.',
  imageUrl: 'https://picsum.photos/id/130/800/600',
  urgentNeeds: [
    { item: 'School Bags', quantity: '90 pcs', urgency: 'High' },
    { item: 'Sugar', quantity: '60 kg', urgency: 'Low' }
  ],
  history: 'Established in 2000.',
  contactEmail: 'care@balsnehalaya.org',
  contactPhone: '+91 98600 77112',
  foundedYear: 2000,
    minAge: 4,
    maxAge: 15
},
{
  id: '39',
  name: 'Jeevan Deep Children Home',
  location: 'Amritsar',
  address: 'Golden Temple Road, Amritsar, Punjab',
  childCount: 48,
  description: 'Cultural home providing Punjabi dance, music, and literacy.',
  imageUrl: 'https://picsum.photos/id/131/800/600',
  urgentNeeds: [
    { item: 'Dals & Pulses', quantity: '90 kg', urgency: 'High' },
    { item: 'Textbooks', quantity: '40 sets', urgency: 'Medium' }
  ],
  history: 'Founded in 2005.',
  contactEmail: 'info@jeevandeep.org',
  contactPhone: '+91 98720 55191',
  foundedYear: 2005,
    minAge: 6,
    maxAge: 16
},
{
  id: '40',
  name: 'Angel Wings Orphanage',
  location: 'Delhi',
  address: 'Dwarka Sector 10, Delhi',
  childCount: 75,
  description: 'A modern care home with digital smart classrooms.',
  imageUrl: 'https://picsum.photos/id/132/800/600',
  urgentNeeds: [
    { item: 'Projectors', quantity: '3 pcs', urgency: 'High' },
    { item: 'Stationery', quantity: '200 pcs', urgency: 'Medium' }
  ],
  history: 'Founded in 2019.',
  contactEmail: 'help@angelwings.org',
  contactPhone: '+91 91234 88121',
  foundedYear: 2019,
    minAge: 4,
    maxAge: 17
},
{
  id: '41',
  name: 'Sai Kripa Bal Ghar',
  location: 'Bhopal',
  address: 'MP Nagar, Bhopal, Madhya Pradesh',
  childCount: 82,
  description: 'A peaceful shelter providing meditation and education.',
  imageUrl: 'https://picsum.photos/id/133/800/600',
  urgentNeeds: [
    { item: 'Milk Powder', quantity: '40 jars', urgency: 'High' },
    { item: 'Detergent', quantity: '20 kg', urgency: 'Low' }
  ],
  history: 'Running since 1996.',
  contactEmail: 'info@saikripa.org',
  contactPhone: '+91 99819 22119',
  foundedYear: 1996,
    minAge: 2,
    maxAge: 16
},
{
  id: '42',
  name: 'Ujjwal Bal Ashram',
  location: 'Udaipur',
  address: 'Fatehpura, Udaipur, Rajasthan',
  childCount: 55,
  description: 'A lakeside care home offering music & yoga.',
  imageUrl: 'https://picsum.photos/id/134/800/600',
  urgentNeeds: [
    { item: 'Yoga Mats', quantity: '40 pcs', urgency: 'Medium' },
    { item: 'Cooking Oil', quantity: '35 liters', urgency: 'High' }
  ],
  history: 'Founded in 2010.',
  contactEmail: 'contact@ujjwalashram.org',
  contactPhone: '+91 97725 55221',
  foundedYear: 2010,
    minAge: 6,
    maxAge: 18
},
{
  id: '43',
  name: 'New Hope Children Center',
  location: 'Haridwar',
  address: 'Shivalik Nagar, Haridwar, Uttarakhand',
  childCount: 70,
  description: 'Spiritual and educational environment for children.',
  imageUrl: 'https://picsum.photos/id/135/800/600',
  urgentNeeds: [
    { item: 'Blankets', quantity: '70 pcs', urgency: 'High' },
    { item: 'Fruits', quantity: '50 kg', urgency: 'Medium' }
  ],
  history: 'Started in 2003.',
  contactEmail: 'info@newhopeharidwar.org',
  contactPhone: '+91 99273 45212',
  foundedYear: 2003,
    minAge: 6,
    maxAge: 15
},
{
  id: '44',
  name: 'Bal Bharti Seva Ghar',
  location: 'Ajmer',
  address: 'Civil Lines, Ajmer, Rajasthan',
  childCount: 52,
  description: 'Historic orphanage providing classical music & education.',
  imageUrl: 'https://picsum.photos/id/136/800/600',
  urgentNeeds: [
    { item: 'Classical Instruments', quantity: '10 pcs', urgency: 'Medium' },
    { item: 'Rice Bags', quantity: '10 bags', urgency: 'High' }
  ],
  history: 'Founded in 1985.',
  contactEmail: 'help@balbharti.org',
  contactPhone: '+91 94141 88220',
  foundedYear: 1985,
    minAge: 1,
    maxAge: 14
},
{
  id: '45',
  name: 'Little Bloom Children Home',
  location: 'Mangalore',
  address: 'Hampankatta, Mangalore, Karnataka',
  childCount: 48,
  description: 'A seaside home focusing on sports and English learning.',
  imageUrl: 'httpsum.photos/id/137/800/600',
  urgentNeeds: [
    { item: 'Football Kits', quantity: '20 sets', urgency: 'Medium' },
    { item: 'Dry Fruits', quantity: '15 kg', urgency: 'High' }
  ],
  history: 'Established in 2016.',
  contactEmail: 'contact@littlebloom.org',
  contactPhone: '+91 99452 66221',
  foundedYear: 2016,
    minAge: 2,
    maxAge: 18
},
{
  id: '46',
  name: 'Faith Home for Children',
  location: 'Kochi',
  address: 'Kaloor, Kochi, Kerala',
  childCount: 69,
  description: 'Home teaching moral values along with academics.',
  imageUrl: 'https://picsum.photos/id/138/800/600',
  urgentNeeds: [
    { item: 'Rice Bags', quantity: '12 bags', urgency: 'High' },
    { item: 'Books', quantity: '50 pcs', urgency: 'Low' }
  ],
  history: 'Started in 2004.',
  contactEmail: 'faithhome@care.in',
  contactPhone: '+91 98470 55221',
  foundedYear: 2004,
    minAge: 2,
    maxAge: 18
},
{
  id: '47',
  name: 'Unity Children Care',
  location: 'Kota',
  address: 'Talwandi, Kota, Rajasthan',
  childCount: 85,
  description: 'A care home that supports competitive exam preparation.',
  imageUrl: 'https://picsum.photos/id/139/800/600',
  urgentNeeds: [
    { item: 'Books (JEE + NEET)', quantity: '40 sets', urgency: 'High' },
    { item: 'Glucose Biscuits', quantity: '80 packs', urgency: 'Low' }
  ],
  history: 'Founded in 2018.',
  contactEmail: 'contact@unitycare.org',
  contactPhone: '+91 91230 22112',
  foundedYear: 2018,
    minAge: 4,
    maxAge: 16
},
{
  id: '48',
  name: 'Bright Star Home',
  location: 'Meerut',
  address: 'Shastri Nagar, Meerut, Uttar Pradesh',
  childCount: 50,
  description: 'A nurturing home providing nutrition and education.',
  imageUrl: 'https://picsum.photos/id/140/800/600',
  urgentNeeds: [
    { item: 'Sanitary Pads', quantity: '120 packs', urgency: 'High' },
    { item: 'Rice', quantity: '100 kg', urgency: 'Medium' }
  ],
  history: 'Established in 2014.',
  contactEmail: 'support@brightstar.org',
  contactPhone: '+91 98370 55221',
  foundedYear: 2014,
    minAge: 5,
    maxAge: 14
},
{
  id: '49',
  name: 'Sunbeam Children Center',
  location: 'Gwalior',
  address: 'DD Nagar, Gwalior, Madhya Pradesh',
  childCount: 76,
  description: 'A large facility with excellent sports grounds.',
  imageUrl: 'https://picsum.photos/id/141/800/600',
  urgentNeeds: [
    { item: 'Sports Jerseys', quantity: '40 pcs', urgency: 'Medium' },
    { item: 'Toiletries', quantity: '60 kits', urgency: 'High' }
  ],
  history: 'Founded in 2001.',
  contactEmail: 'info@sunbeamgwalior.org',
  contactPhone: '+91 90980 22112',
  foundedYear: 2001,
    minAge: 3,
    maxAge: 18
},
{
  id: '50',
  name: 'Umeed Foundation Home',
  location: 'Faridabad',
  address: 'Sector 15, Faridabad, Haryana',
  childCount: 43,
  description: 'A joyful home providing computer literacy.',
  imageUrl: 'https://picsum.photos/id/142/800/600',
  urgentNeeds: [
    { item: 'Computers', quantity: '4 pcs', urgency: 'High' },
    { item: 'Notebooks', quantity: '100 pcs', urgency: 'Medium' }
  ],
  history: 'Founded in 2012.',
  contactEmail: 'help@umeedfoundation.org',
  contactPhone: '+91 98730 55221',
  foundedYear: 2012,
    minAge: 4,
    maxAge: 17
},
{
  id: '51',
  name: 'Happy Home Orphanage',
  location: 'Pondicherry',
  address: 'Heritage Street, Pondicherry',
  childCount: 35,
  description: 'A seaside home with French schooling influence.',
  imageUrl: 'https://picsum.photos/id/143/800/600',
  urgentNeeds: [
    { item: 'Uniforms', quantity: '40 sets', urgency: 'High' },
    { item: 'Pulses', quantity: '50 kg', urgency: 'Medium' }
  ],
  history: 'Started in 2010.',
  contactEmail: 'happyhome@care.in',
  contactPhone: '+91 99440 55221',
  foundedYear: 2010,
    minAge: 1,
    maxAge: 17
},
{
  id: '52',
  name: 'Krishna Bal Ashram',
  location: 'Agra',
  address: 'Tajganj, Agra, Uttar Pradesh',
  childCount: 62,
  description: 'A heritage-inspired home focused on moral education.',
  imageUrl: 'https://picsum.photos/id/144/800/600',
  urgentNeeds: [
    { item: 'Study Lamps', quantity: '30 pcs', urgency: 'Low' },
    { item: 'Rice Bags', quantity: '10 bags', urgency: 'High' }
  ],
  history: 'Founded in 1999.',
  contactEmail: 'info@krishnabal.org',
  contactPhone: '+91 98970 55112',
  foundedYear: 1999,
    minAge: 3,
    maxAge: 17
},
{
  id: '53',
  name: 'Charity Children Home',
  location: 'Jalandhar',
  address: 'Model Town, Jalandhar, Punjab',
  childCount: 54,
  description: 'A community-funded home providing emotional support.',
  imageUrl: 'https://picsum.photos/id/145/800/600',
  urgentNeeds: [
    { item: 'Fruits', quantity: '60 kg', urgency: 'Medium' },
    { item: 'Milk Packets', quantity: '80 liters', urgency: 'High' }
  ],
  history: 'Established in 2008.',
  contactEmail: 'contact@charityhome.org',
  contactPhone: '+91 98030 55111',
  foundedYear: 2008,
    minAge: 3,
    maxAge: 15
},
{
  id: '54',
  name: 'Little Steps Children Home',
  location: 'Srinagar',
  address: 'Rajbagh, Srinagar, J&K',
  childCount: 40,
  description: 'A peaceful home in the hills focusing on meditation.',
  imageUrl: 'https://picsum.photos/id/146/800/600',
  urgentNeeds: [
    { item: 'Winter Jackets', quantity: '50 pcs', urgency: 'High' },
    { item: 'Textbooks', quantity: '30 sets', urgency: 'Low' }
  ],
  history: 'Founded in 2001.',
  contactEmail: 'info@littlesteps.org',
  contactPhone: '+91 95410 22112',
  foundedYear: 2001,
    minAge: 6,
    maxAge: 17
},
{
  id: '55',
  name: 'Angel Care Center',
  location: 'Jaipur',
  address: 'Malviya Nagar, Jaipur, Rajasthan',
  childCount: 72,
  description: 'A vibrant home promoting arts and crafts.',
  imageUrl: 'https://picsum.photos/id/147/800/600',
  urgentNeeds: [
    { item: 'Art Kits', quantity: '50 sets', urgency: 'Medium' },
    { item: 'Milk Powder', quantity: '20 jars', urgency: 'High' }
  ],
  history: 'Started in 2014.',
  contactEmail: 'angelcare@ngo.org',
  contactPhone: '+91 99820 66119',
  foundedYear: 2014,
    minAge: 2,
    maxAge: 17
},
{
  id: '56',
  name: 'United Children Care Center',
  location: 'Patiala',
  address: 'Tripuri Town, Patiala, Punjab',
  childCount: 63,
  description: 'A stable home providing education and healthcare.',
  imageUrl: 'https://picsum.photos/id/148/800/600',
  urgentNeeds: [
    { item: 'Rice Bags', quantity: '6 bags', urgency: 'High' },
    { item: 'Sanitary Pads', quantity: '60 packs', urgency: 'Medium' }
  ],
  history: 'Established in 2010.',
  contactEmail: 'support@unitedcare.org',
  contactPhone: '+91 98150 55221',
  foundedYear: 2010,
    minAge: 6,
    maxAge: 14
},
{
  id: '57',
  name: 'Sparsh Children Home',
  location: 'Shillong',
  address: 'Police Bazaar, Shillong, Meghalaya',
  childCount: 34,
  description: 'A hill-region home focused on tribal children.',
  imageUrl: 'https://picsum.photos/id/149/800/600',
  urgentNeeds: [
    { item: 'Warm Clothes', quantity: '40 pcs', urgency: 'High' },
    { item: 'Books', quantity: '20 pcs', urgency: 'Low' }
  ],
  history: 'Started in 2017.',
  contactEmail: 'info@sparshhome.in',
  contactPhone: '+91 97740 55112',
  foundedYear: 2017,
    minAge: 4,
    maxAge: 17
},
{
  id: '58',
  name: 'Aaradhya Bal Ghar',
  location: 'Ghaziabad',
  address: 'Indirapuram, Ghaziabad, Uttar Pradesh',
  childCount: 70,
  description: 'A structured home providing discipline and values.',
  imageUrl: 'https://picsum.photos/id/150/800/600',
  urgentNeeds: [
    { item: 'Rice Bags', quantity: '10 bags', urgency: 'High' },
    { item: 'School Bags', quantity: '60 pcs', urgency: 'Medium' }
  ],
  history: 'Founded in 2006.',
  contactEmail: 'contact@aaradhyaghar.org',
  contactPhone: '+91 98733 44112',
  foundedYear: 2006,
    minAge: 2,
    maxAge: 16
},
{
  id: '59',
  name: 'Maa Shakti Orphanage',
  location: 'Bihar Sharif',
  address: 'Station Road, Bihar Sharif, Bihar',
  childCount: 55,
  description: 'A traditional home offering moral education.',
  imageUrl: 'https://picsum.photos/id/151/800/600',
  urgentNeeds: [
    { item: 'Blankets', quantity: '50 pcs', urgency: 'High' },
    { item: 'Rice Bags', quantity: '8 bags', urgency: 'Medium' }
  ],
  history: 'Running since 1993.',
  contactEmail: 'maashakti@care.in',
  contactPhone: '+91 91288 55111',
  foundedYear: 1993,
    minAge: 5,
    maxAge: 17
},
{
  id: '60',
  name: 'Bal Mitra Foundation',
  location: 'Noida',
  address: 'Sector 62, Noida, Uttar Pradesh',
  childCount: 95,
  description: 'A large home with smart classrooms and digital training.',
  imageUrl: 'https://picsum.photos/id/152/800/600',
  urgentNeeds: [
    { item: 'Smart TVs', quantity: '2 pcs', urgency: 'High' },
    { item: 'Books', quantity: '120 pcs', urgency: 'Medium' }
  ],
  history: 'Founded in 2020.',
  contactEmail: 'info@balmitra.org',
  contactPhone: '+91 98181 55172',
  foundedYear: 2020,
    minAge: 5,
    maxAge: 17
}
];

export const MOCK_DONATION_CATEGORIES = [
  { name: DonationType.FOOD, value: 300 },
  { name: DonationType.CLOTHES, value: 300 },
  { name: DonationType.EDUCATION, value: 200 },
  { name: DonationType.BOOKS, value: 150 },
  { name: DonationType.OTHER, value: 100 },
];