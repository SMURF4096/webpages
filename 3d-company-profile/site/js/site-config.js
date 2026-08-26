mountScrollWorld(document.getElementById('world'), {
  brand: { name: 'SS Integration', href: '#top' },
  cta: { label: 'Contact', href: 'mailto:Estimate@ssintegration.co.th' },
  hint: 'scroll through the systems',
  nav: true,
  atmosphere: true,
  diveScroll: 1.18,
  crossfade: 0.16,
  sections: [
    {
      id: 'partner',
      label: 'Company',
      still: 'assets/generated/01-partner-3d.webp',
      stillMobile: 'assets/generated/01-partner-mobile.webp',
      accent: 'oklch(0.54 0.16 247)',
      scroll: 1.5,
      linger: 0.28,
      eyebrow: 'Company profile',
      title: 'Your M&E partner.',
      body: 'SS Integration designs, installs, and supports the systems that keep modern buildings working.',
      tags: ['Established 1998', '฿50M capital', 'MEP']
    },
    {
      id: 'design',
      label: 'Design',
      still: 'assets/generated/02-design-3d.webp',
      stillMobile: 'assets/generated/02-design-mobile.webp',
      accent: 'oklch(0.57 0.14 242)',
      linger: 0.18,
      eyebrow: 'Engineering first',
      title: 'Coordinate before site.',
      body: 'Analysis, consulting, system design, and BIM coordination align every discipline before work moves to site.',
      tags: ['Consulting', 'BIM coordination', 'System design']
    },
    {
      id: 'electrical',
      label: 'Electrical',
      still: 'assets/generated/03-electrical-3d.webp',
      stillMobile: 'assets/generated/03-electrical-mobile.webp',
      accent: 'oklch(0.52 0.17 252)',
      eyebrow: 'Electrical systems',
      title: 'Power with purpose.',
      body: 'High- and low-voltage distribution, backup power, controls, and automation are designed as one dependable system.',
      tags: ['HV / LV', 'Backup power', 'Automation']
    },
    {
      id: 'mechanical',
      label: 'Mechanical',
      still: 'assets/generated/04-mechanical-3d.webp',
      stillMobile: 'assets/generated/04-mechanical-mobile.webp',
      accent: 'oklch(0.65 0.13 225)',
      eyebrow: 'Mechanical systems',
      title: 'Air, water and safety.',
      body: 'HVAC, ventilation, plumbing, wastewater, and fire protection work together behind the building.',
      tags: ['HVAC / MVAC', 'Plumbing', 'Fire protection']
    },
    {
      id: 'delivery',
      label: 'Delivery',
      still: 'assets/generated/05-delivery-3d.webp',
      stillMobile: 'assets/generated/05-delivery-mobile.webp',
      accent: 'oklch(0.59 0.13 236)',
      eyebrow: 'Project delivery',
      title: 'Installed. Tested. Maintained.',
      body: 'Professional installation, commissioning, maintenance, repair, and upgrades keep systems efficient after handover.',
      tags: ['Installation', 'Commissioning', 'Maintenance']
    },
    {
      id: 'clients',
      label: 'References',
      still: 'assets/generated/06-clients-3d.webp',
      stillMobile: 'assets/generated/06-clients-mobile.webp',
      accent: 'oklch(0.54 0.16 247)',
      scroll: 1.42,
      linger: 0.3,
      eyebrow: 'Selected references',
      title: 'Trusted across critical environments.',
      body: 'Customer references span healthcare, hospitality, finance, industry, culture, food production, telecoms, and energy.',
      tags: ['Healthcare', 'Hospitality', 'Industry'],
      logos: [
        { name: 'Bangkok Hospital', src: 'assets/clients/bangkok-hospital.svg' },
        { name: 'BNH Hospital', src: 'assets/clients/bnh.svg' },
        { name: 'King Chulalongkorn Memorial Hospital', src: 'assets/clients/king-chulalongkorn.svg' },
        { name: 'Krungsri', src: 'assets/clients/krungsri.png' },
        { name: 'Marriott', src: 'assets/clients/marriott.jpg' },
        { name: 'Dutch Mill', src: 'assets/clients/dutch-mill.png' },
        { name: 'MOCA Bangkok', src: 'assets/clients/moca.jpg' },
        { name: 'Pfizer', src: 'assets/clients/pfizer.svg' },
        { name: 'TOT', src: 'assets/clients/tot.svg' },
        { name: 'Q8', src: 'assets/clients/q8.png' },
        { name: "Tiffany's Show Pattaya", src: 'assets/clients/tiffany.jpg' },
        { name: 'Ansell', src: 'assets/clients/ansell.svg' }
      ]
    },
    {
      id: 'history',
      label: 'History',
      still: 'assets/generated/07-history-3d.webp',
      stillMobile: 'assets/generated/07-history-mobile.webp',
      accent: 'oklch(0.5 0.15 247)',
      scroll: 1.38,
      linger: 0.32,
      eyebrow: 'Since 1998',
      title: 'Built to move forward.',
      body: 'From electrical work in 1998 to integrated MEP, BIM, and intelligent building systems today.',
      tags: ['1998 foundation', '2005 expansion', '2018 BIM / BMS']
    },
    {
      id: 'contact',
      label: 'Contact',
      still: 'assets/generated/08-contact-3d.webp',
      stillMobile: 'assets/generated/08-contact-mobile.webp',
      accent: 'oklch(0.54 0.16 247)',
      scroll: 1.55,
      linger: 0.38,
      eyebrow: 'Start a project',
      title: "Let's build what comes next.",
      body: 'Talk with SS Integration about your next mechanical, electrical, or building systems project.',
      tags: ['Bangna, Samut Prakan', 'Mon–Fri 08:00–17:00'],
      cta: {
        primary: { label: 'Email for an estimate', href: 'mailto:Estimate@ssintegration.co.th' },
        secondary: { label: 'Call +66 (0) 2 751-9100-2', href: 'tel:+6627519100' }
      }
    }
  ],
  connectors: []
});
