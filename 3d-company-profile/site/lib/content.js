import { withBasePath } from './paths';

const assets = withBasePath('/assets');

const clientSectors = [
  {
    id: 'healthcare', labelTh: 'Healthcare / สุขภาพ', labelEn: 'Healthcare',
    clients: [
      ['bangkok-hospital.svg', 'Bangkok Hospital'],
      ['bnh.svg', 'BNH Hospital'],
      ['king-chulalongkorn.svg', 'King Chulalongkorn Memorial Hospital'],
      ['pfizer.svg', 'Pfizer'],
    ],
  },
  { id: 'hospitality', labelTh: 'Hospitality / โรงแรม', labelEn: 'Hospitality', clients: [['marriott.jpg', 'Marriott']] },
  { id: 'finance', labelTh: 'Finance / การเงิน', labelEn: 'Finance', clients: [['krungsri.png', 'Krungsri']] },
  { id: 'industry', labelTh: 'Industry / อุตสาหกรรม', labelEn: 'Industry', clients: [['ansell.svg', 'Ansell']] },
  { id: 'food', labelTh: 'Food / อาหาร', labelEn: 'Food', clients: [['dutch-mill.png', 'Dutch Mill']] },
  {
    id: 'culture', labelTh: 'Culture / วัฒนธรรม', labelEn: 'Culture',
    clients: [['moca.jpg', 'MOCA Bangkok'], ['tiffany.jpg', "Tiffany's Show Pattaya"]],
  },
  { id: 'telecoms', labelTh: 'Telecoms / โทรคมนาคม', labelEn: 'Telecoms', clients: [['tot.svg', 'TOT']] },
  { id: 'energy', labelTh: 'Energy / พลังงาน', labelEn: 'Energy', clients: [['q8.png', 'Q8']] },
];

const buildClientGroups = (lang) => clientSectors.map(({ id, labelTh, labelEn, clients }) => ({
  id,
  label: lang === 'th' ? labelTh : labelEn,
  clients: clients.map(([file, name]) => ({ src: `${assets}/clients/${file}`, name })),
}));

const sceneMedia = (slug) => ({
  desktop: `${assets}/scenes/${slug}-3d.webp`,
  mobile: `${assets}/scenes/${slug}-mobile.webp`,
});

export const thContent = {
  lang: 'th',
  languageLabel: 'EN',
  languageHref: withBasePath('/en/'),
  nav: [
    ['profile', 'ภาพรวม'],
    ['journey', 'วิธีทำงาน'],
    ['systems', 'ระบบวิศวกรรม'],
    ['history', 'ประวัติบริษัท'],
    ['clients', 'ลูกค้าและโครงการ'],
    ['contact', 'ติดต่อเรา'],
  ],
  headerCta: 'ขอใบเสนอราคา',
  motionSteps: ['ออกแบบ', 'ติดตั้ง', 'ทดสอบ', 'ดูแล'],
  hero: {
    title: 'ระบบที่ทำให้อาคารทำงาน',
    body: 'SS Integration ออกแบบ ติดตั้ง ทดสอบ และดูแลระบบวิศวกรรมประกอบอาคารให้ทำงานร่วมกันอย่างเป็นระบบ',
    primary: 'สำรวจระบบ',
    secondary: 'เริ่มโครงการ',
    facts: [
      ['ก่อตั้ง', '1998'],
      ['ทุนจดทะเบียน', '50 ล้านบาท'],
      ['เลขทะเบียน', '0115541002191'],
      ['ขอบเขตงาน', '6 ระบบหลัก'],
    ],
  },
  journeyTitle: 'เดินผ่านทุกขั้นตอนของงานวิศวกรรม',
  journeyIntro: 'เลือกแต่ละขั้นตอนเพื่อดูเส้นทางตั้งแต่การประสานแบบ ไปจนถึงการติดตั้ง ทดสอบ ส่งมอบ และบำรุงรักษา',
  scenes: [
    {
      id: 'partner', label: 'พันธมิตรด้าน M&E', title: 'เริ่มจากภาพรวมของทั้งอาคาร',
      body: 'เรามองระบบไฟฟ้า เครื่องกล สุขาภิบาล ความปลอดภัย และระบบควบคุมเป็นโครงสร้างเดียวกันตั้งแต่ต้น',
      proof: ['ออกแบบ', 'ติดตั้ง', 'บำรุงรักษา'], ...sceneMedia('01-partner'),
    },
    {
      id: 'design', label: 'ออกแบบและประสานงาน', title: 'ประสานแบบก่อนเข้าสู่หน้างาน',
      body: 'การวิเคราะห์ ออกแบบระบบ และ BIM Coordination ช่วยให้ทุกสาขาทำงานร่วมกันได้ก่อนเริ่มติดตั้งจริง',
      proof: ['วิเคราะห์ระบบ', 'BIM Coordination', 'แบบก่อสร้าง'], ...sceneMedia('02-design'),
    },
    {
      id: 'electrical', label: 'ระบบไฟฟ้า', title: 'จ่ายพลังงานอย่างมีเป้าหมาย',
      body: 'ระบบไฟฟ้าแรงสูงและแรงต่ำ ไฟฟ้าสำรอง ระบบควบคุม และระบบอัตโนมัติถูกวางให้เป็นโครงข่ายที่เชื่อถือได้',
      proof: ['HV / LV', 'ไฟฟ้าสำรอง', 'Automation'], ...sceneMedia('03-electrical'),
    },
    {
      id: 'mechanical', label: 'ระบบเครื่องกล', title: 'อากาศ น้ำ และความปลอดภัย',
      body: 'HVAC การระบายอากาศ สุขาภิบาล บำบัดน้ำเสีย และระบบป้องกันอัคคีภัยทำงานร่วมกันอยู่เบื้องหลังอาคาร',
      proof: ['HVAC / MVAC', 'Plumbing', 'Fire protection'], ...sceneMedia('04-mechanical'),
    },
    {
      id: 'delivery', label: 'ส่งมอบตลอดวงจร', title: 'ติดตั้ง ทดสอบ และดูแลต่อเนื่อง',
      body: 'ทีมงานดูแลงานติดตั้ง Commissioning เอกสารส่งมอบ งานซ่อมบำรุง และการปรับปรุงระบบหลังใช้งาน',
      proof: ['Installation', 'Commissioning', 'Maintenance'], ...sceneMedia('05-delivery'),
    },
    {
      id: 'references', label: 'ผลงานอ้างอิง', title: 'ประสบการณ์ในสภาพแวดล้อมสำคัญ',
      body: 'รายชื่อลูกค้าครอบคลุมโรงพยาบาล โรงแรม การเงิน อุตสาหกรรม อาหาร วัฒนธรรม โทรคมนาคม และพลังงาน',
      proof: ['Healthcare', 'Hospitality', 'Industry'], ...sceneMedia('06-clients'),
    },
    {
      id: 'history', label: 'ตั้งแต่ปี 1998', title: 'เติบโตจากพื้นฐานงานระบบ',
      body: 'จากงานไฟฟ้าในปี 1998 สู่ความสามารถด้าน MEP การประสานงาน BIM และระบบควบคุมอาคารในปัจจุบัน',
      proof: ['ก่อตั้ง 1998', 'Integrated MEP', 'BIM / BMS'], ...sceneMedia('07-history'),
    },
    {
      id: 'next-project', label: 'โครงการถัดไป', title: 'คุยเรื่องอาคารของคุณกับเรา',
      body: 'เริ่มต้นจากขอบเขตงาน ปัญหาของโครงการ หรือระบบที่ต้องการปรับปรุง แล้วทีมงานจะติดต่อกลับเพื่อประเมินขั้นต่อไป',
      proof: ['บางนา สมุทรปราการ', 'จันทร์–ศุกร์ 08:00–17:00'], ...sceneMedia('08-contact'),
    },
  ],
  timelineTitle: 'เส้นทางการเติบโตจากงานไฟฟ้าสู่ระบบอาคารครบวงจร',
  timelineIntro: 'หมุดหมายต่อไปนี้อ้างอิงจากข้อมูลประวัติบริษัทในเว็บไซต์เดิม โดยแสดงเฉพาะข้อมูลที่มีอยู่ในโครงการนี้',
  timeline: [
    { year: '1998', title: 'จุดเริ่มต้น', body: 'ก่อตั้งบริษัท เอส เอส อินทีเกรชัน จำกัด ด้วยทุนจดทะเบียนเริ่มต้น 1 ล้านบาท โดยมุ่งเน้นงานระบบไฟฟ้า', metric: 'ทุนเริ่มต้น 1 ล้านบาท' },
    { year: '2005', title: 'ขยายการให้บริการ', body: 'ขยายขอบเขตงานสู่ระบบปรับอากาศและระบบสุขาภิบาล พร้อมเพิ่มทุนจดทะเบียนเป็น 5 ล้านบาท', metric: 'ทุนจดทะเบียน 5 ล้านบาท' },
    { year: '2018', title: 'เชื่อมงานออกแบบกับเทคโนโลยี', body: 'นำ BIM และระบบบริหารจัดการอาคาร (BMS) มาใช้ในการออกแบบ การประสานงาน และการติดตั้ง', metric: 'BIM + BMS' },
    { year: 'ปัจจุบัน', title: 'ระบบวิศวกรรมแบบบูรณาการ', body: 'ให้บริการงานระบบประกอบอาคารหลายสาขาตั้งแต่การออกแบบ ติดตั้ง ทดสอบ ไปจนถึงการบำรุงรักษา ด้วยทุนจดทะเบียน 50 ล้านบาท', metric: 'ทุนจดทะเบียน 50 ล้านบาท', watermark: 'Integrated building systems' },
  ],
  systemsTitle: 'สำรวจระบบที่เชื่อมต่อกัน',
  systemsIntro: 'เลือกแต่ละสาขาเพื่อดูบทบาทในโครงข่ายอาคาร เส้นทางสีน้ำเงินแสดงจุดเชื่อมต่อกับระบบส่วนกลาง',
  systems: [
    { id: 'electrical', icon: 'electrical', label: 'ระบบไฟฟ้า', title: 'Electrical systems', description: 'ออกแบบและติดตั้งระบบแรงสูง แรงต่ำ ไฟฟ้าสำรอง แสงสว่าง และระบบจ่ายกำลัง', deliverables: ['Single-line coordination', 'Power distribution', 'Testing & commissioning'] },
    { id: 'hvac', icon: 'hvac', label: 'ระบบปรับอากาศ', title: 'HVAC / MVAC', description: 'ควบคุมอุณหภูมิ ความชื้น การระบายอากาศ และคุณภาพอากาศให้เหมาะกับการใช้งาน', deliverables: ['Cooling load review', 'Duct & pipe coordination', 'Air balancing'] },
    { id: 'plumbing', icon: 'plumbing', label: 'ระบบสุขาภิบาล', title: 'Plumbing systems', description: 'ระบบน้ำดี ระบายน้ำ บำบัดน้ำเสีย และระบบป้องกันอัคคีภัยที่ประสานกับโครงสร้างอาคาร', deliverables: ['Water supply', 'Drainage & treatment', 'Fire protection'] },
    { id: 'bms', icon: 'bms', label: 'ระบบควบคุมอาคาร', title: 'BAS / BMS', description: 'เชื่อมต่ออุปกรณ์และข้อมูลจากแต่ละระบบเพื่อการตรวจสอบ ควบคุม และบริหารพลังงาน', deliverables: ['Control architecture', 'Point coordination', 'Integrated testing'] },
    { id: 'maintenance', icon: 'maintenance', label: 'บำรุงรักษา', title: 'Lifecycle service', description: 'ตรวจสอบ ซ่อมบำรุง และปรับปรุงระบบเพื่อรักษาประสิทธิภาพหลังส่งมอบโครงการ', deliverables: ['Preventive maintenance', 'Fault diagnosis', 'System upgrades'] },
    { id: 'consulting', icon: 'consulting', label: 'ที่ปรึกษาวิศวกรรม', title: 'Engineering consulting', description: 'วิเคราะห์ความต้องการ ประเมินทางเลือก และประสานแบบให้สอดคล้องกับการใช้งานจริง', deliverables: ['Scope definition', 'Design review', 'BIM coordination'] },
  ],
  clientsTitle: 'หลักฐานจากรายชื่อลูกค้าที่มีอยู่จริง',
  clientsIntro: 'รายชื่อองค์กรที่ปรากฏอยู่ในเอกสารอ้างอิงของ SSI เดิม เครื่องหมายการค้าทั้งหมดเป็นของเจ้าของแต่ละราย และต้องมีหลักฐานสิทธิ์ก่อนเผยแพร่สู่สาธารณะ',
  clientGroups: buildClientGroups('th'),
  contact: {
    title: 'ให้ระบบของโครงการถัดไปเริ่มต้นอย่างถูกต้อง',
    body: 'ส่งรายละเอียดขอบเขตงานหรือปัญหาระบบที่ต้องการแก้ไข ทีมงาน SS Integration พร้อมพูดคุยและประเมินแนวทางเบื้องต้น',
    emailLabel: 'ส่งอีเมลโครงการ', phoneLabel: 'โทร +66 (0) 2 751-9100-2', lineLabel: 'ติดต่อผ่าน LINE', profileLabel: 'ดาวน์โหลด Company Profile',
    address: '40/14 อาคารบางนาทาวเวอร์ ซี ถนนบางนา–ตราด ตำบลบางแก้ว อำเภอบางพลี สมุทรปราการ 10540',
    mapLabel: 'ที่ตั้งสำนักงาน SS Integration',
    mapCta: 'เปิดเส้นทางใน Google Maps',
  },
  footerNote: 'Your Partner In Mechanical & Electrical Service Installation',
};

export const enContent = {
  ...thContent,
  lang: 'en', languageLabel: 'ไทย', languageHref: withBasePath('/'),
  nav: [['profile', 'Overview'], ['journey', 'How we work'], ['systems', 'Systems'], ['history', 'History'], ['clients', 'Clients & projects'], ['contact', 'Contact']],
  headerCta: 'Request a quote',
  motionSteps: ['Design', 'Install', 'Test', 'Care'],
  hero: {
    title: 'The systems that make buildings work',
    body: 'SS Integration designs, installs, commissions, and supports coordinated building engineering systems.',
    primary: 'Explore the systems', secondary: 'Start a project',
    facts: [['Established', '1998'], ['Registered capital', 'THB 50M'], ['Registration', '0115541002191'], ['Scope', '6 disciplines']],
  },
  journeyTitle: 'Walk through the complete engineering lifecycle',
  journeyIntro: 'Choose a stage to follow the work from coordinated design through installation, commissioning, handover, and long-term maintenance.',
  scenes: [
    { id: 'partner', label: 'Your M&E partner', title: 'Start with the whole building', body: 'Electrical, mechanical, plumbing, safety, and controls are treated as one coordinated system from the beginning.', proof: ['Design', 'Installation', 'Maintenance'], ...sceneMedia('01-partner') },
    { id: 'design', label: 'Design coordination', title: 'Coordinate before site', body: 'Analysis, system design, and BIM coordination align every discipline before installation begins.', proof: ['System analysis', 'BIM coordination', 'Construction drawings'], ...sceneMedia('02-design') },
    { id: 'electrical', label: 'Electrical systems', title: 'Power with purpose', body: 'High- and low-voltage distribution, backup power, controls, and automation form one dependable network.', proof: ['HV / LV', 'Backup power', 'Automation'], ...sceneMedia('03-electrical') },
    { id: 'mechanical', label: 'Mechanical systems', title: 'Air, water, and safety', body: 'HVAC, ventilation, plumbing, wastewater, and fire protection work together behind the building.', proof: ['HVAC / MVAC', 'Plumbing', 'Fire protection'], ...sceneMedia('04-mechanical') },
    { id: 'delivery', label: 'Lifecycle delivery', title: 'Installed. Tested. Maintained.', body: 'The team covers installation, commissioning, handover documentation, maintenance, repair, and later upgrades.', proof: ['Installation', 'Commissioning', 'Maintenance'], ...sceneMedia('05-delivery') },
    { id: 'references', label: 'Selected references', title: 'Experience across critical environments', body: 'The existing client list spans healthcare, hospitality, finance, industry, food, culture, telecoms, and energy.', proof: ['Healthcare', 'Hospitality', 'Industry'], ...sceneMedia('06-clients') },
    { id: 'history', label: 'Since 1998', title: 'Built on engineering foundations', body: 'From electrical work in 1998 to integrated MEP, BIM coordination, and building controls today.', proof: ['Established 1998', 'Integrated MEP', 'BIM / BMS'], ...sceneMedia('07-history') },
    { id: 'next-project', label: 'Your next project', title: 'Talk to us about your building', body: 'Start with a scope, a project constraint, or a system that needs improvement, and the team can discuss the next step.', proof: ['Bangna, Samut Prakan', 'Mon–Fri 08:00–17:00'], ...sceneMedia('08-contact') },
  ],
  timelineTitle: 'The path from electrical work to integrated building systems',
  timelineIntro: 'These milestones are drawn from the company-history information already present in the original website and this project.',
  timeline: [
    { year: '1998', title: 'The beginning', body: 'SS Integration Co., Ltd. was founded with initial registered capital of THB 1 million, focusing on electrical systems.', metric: 'THB 1M initial capital' },
    { year: '2005', title: 'Service expansion', body: 'The service scope expanded to HVAC and plumbing systems, with registered capital increased to THB 5 million.', metric: 'THB 5M registered capital' },
    { year: '2018', title: 'Connected engineering', body: 'BIM and Building Management Systems (BMS) were introduced into design coordination and installation work.', metric: 'BIM + BMS' },
    { year: 'Present', title: 'Integrated building systems', body: 'The company now supports multiple building-engineering disciplines from design and installation through commissioning and maintenance, with THB 50 million registered capital.', metric: 'THB 50M registered capital', watermark: 'Integrated building systems' },
  ],
  systemsTitle: 'Explore the connected systems',
  systemsIntro: 'Select a discipline to see its role in the building network. The blue route shows its connection to the shared coordination layer.',
  systems: [
    { id: 'electrical', icon: 'electrical', label: 'Electrical', title: 'Electrical systems', description: 'High voltage, low voltage, backup power, lighting, and dependable power distribution.', deliverables: ['Single-line coordination', 'Power distribution', 'Testing & commissioning'] },
    { id: 'hvac', icon: 'hvac', label: 'HVAC / MVAC', title: 'Air and climate systems', description: 'Temperature, humidity, ventilation, and indoor air quality coordinated for the intended use.', deliverables: ['Cooling load review', 'Duct & pipe coordination', 'Air balancing'] },
    { id: 'plumbing', icon: 'plumbing', label: 'Plumbing', title: 'Water and safety systems', description: 'Water supply, drainage, wastewater treatment, and fire protection coordinated with the building.', deliverables: ['Water supply', 'Drainage & treatment', 'Fire protection'] },
    { id: 'bms', icon: 'bms', label: 'BAS / BMS', title: 'Building controls', description: 'Connected equipment and data for supervision, control, and energy management.', deliverables: ['Control architecture', 'Point coordination', 'Integrated testing'] },
    { id: 'maintenance', icon: 'maintenance', label: 'Maintenance', title: 'Lifecycle service', description: 'Inspection, preventive maintenance, repair, and upgrades that sustain performance after handover.', deliverables: ['Preventive maintenance', 'Fault diagnosis', 'System upgrades'] },
    { id: 'consulting', icon: 'consulting', label: 'Consulting', title: 'Engineering consulting', description: 'Requirements analysis, option assessment, design review, and coordinated technical planning.', deliverables: ['Scope definition', 'Design review', 'BIM coordination'] },
  ],
  clientsTitle: 'Evidence from the existing client roster',
  clientsIntro: 'Organizations shown in SSI’s existing reference materials. Every mark remains the property of its respective owner and needs documented display rights before public release.',
  clientGroups: buildClientGroups('en'),
  contact: {
    title: 'Start the next project with the systems aligned',
    body: 'Share the project scope or the system problem you need to solve. SS Integration can discuss the requirement and assess a practical next step.',
    emailLabel: 'Email the project team', phoneLabel: 'Call +66 (0) 2 751-9100-2', lineLabel: 'Contact us on LINE', profileLabel: 'Download company profile',
    address: '40/14 Bangna Tower C, Bangna–Trad Road, Bangkaew, Bangplee, Samut Prakan 10540, Thailand',
    mapLabel: 'SS Integration office location',
    mapCta: 'Open directions in Google Maps',
  },
};
