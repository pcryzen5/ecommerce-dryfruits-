/**
 * Herbal Page - Information-rich hub for Herbal Extracts and Medicinal Herbs
 */
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Leaf, Info, Sprout, ShieldCheck, Heart,
  FlaskConical, Droplets, Package, Ruler,
  Search, Filter
} from 'lucide-react';

const herbalExtracts = [
  {
    id: 'apamarga',
    name: 'Apamarga Extract',
    botanical: 'Achyranthes aspera L.',
    family: 'Amaranthaceae',
    partUsed: 'Whole Plant / Root',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Anti-inflammatory agent, useful in Hemorrhoids',
    supply: '10,000 / Month',
    benefits: ['Supports digestion and metabolism', 'Helps reduce inflammation and joint discomfort'],
    color: 'from-green-50 to-emerald-50',
    accent: '#4d7c5a',
    image: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=500&q=80',
  },
  {
    id: 'manjishtha',
    name: 'Manjishtha Extract',
    botanical: 'Rubia cordifolia',
    family: 'Rubiaceae',
    partUsed: 'Root',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Blood purification, skin health',
    supply: 'On Request',
    benefits: ['Supports blood purification', 'Promotes clear and healthy skin'],
    color: 'from-rose-50 to-orange-50',
    accent: '#8b5a3c',
    image: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=500&q=80',
  },
  {
    id: 'gojiberry',
    name: 'GojiBerry Extract',
    botanical: 'Lycium barbarum L.',
    family: 'Solanaceae',
    partUsed: 'Fruit',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Diabetes, high blood pressure, fever, age-related eye problems',
    supply: '2,000 / Month',
    benefits: ['Rich antioxidant support', 'Supports immune system function'],
    color: 'from-red-50 to-rose-50',
    accent: '#c0392b',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=80',
  },
  {
    id: 'dandelion',
    name: 'Dandelion Extract',
    botanical: 'Taraxacum officinale',
    family: 'Asteraceae',
    partUsed: 'Root / Leaf / Whole Plant',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Loss of appetite, upset stomach, intestinal gas, gallstones, joint pain',
    supply: '2,000 / Month',
    benefits: ['Supports liver health and natural detoxification', 'Aids digestion and bike production'],
    color: 'from-yellow-50 to-lime-50',
    accent: '#c9a227',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&q=80',
  },
  {
    id: 'blacktea',
    name: 'Black Tea Extract',
    botanical: 'Camellia sinensis',
    family: 'Theaceae',
    partUsed: 'Leaves',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Antioxidant',
    supply: '2,000 / Month',
    benefits: ['Rich in antioxidants (polyphenols)', 'Supports heart and cardiovascular health'],
    color: 'from-amber-50 to-brown-50',
    accent: '#5d4037',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&q=80',
  },
  {
    id: 'bhringraj',
    name: 'Bhringraj Extract',
    botanical: 'Eclipta alba',
    family: 'Asteraceae',
    partUsed: 'Whole Plant / Leaves',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Hair care, scalp health',
    supply: 'On Request',
    benefits: ['Supports hair growth and reduces hair fall', 'Promotes scalp and hair pigmentation health'],
    color: 'from-green-50 to-teal-50',
    accent: '#2e7d5e',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&q=80',
  },
  {
    id: 'cissus',
    name: 'Cissus quadrangularis Extract',
    botanical: 'Cissus quadrangularis L.',
    family: 'Vitaceae',
    partUsed: 'Stem',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Bone health, joint support',
    supply: 'On Request',
    benefits: ['Supports bone health and fracture healing', 'Helps in joint and ligament strength'],
    color: 'from-lime-50 to-green-50',
    accent: '#558b2f',
    image: 'https://images.unsplash.com/photo-1502899576159-f224dc2349fa?w=500&q=80',
  },
  {
    id: 'chitrakmool',
    name: 'Chitrakmool Extract',
    botanical: 'Plumbago zeylanica',
    family: 'Plumbaginaceae',
    partUsed: 'Root',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Digestive support, metabolism',
    supply: 'On Request',
    benefits: ['Supports digestion and appetite stimulation', 'Helps improve metabolism (Agni)'],
    color: 'from-orange-50 to-amber-50',
    accent: '#e65100',
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=500&q=80',
  },
  {
    id: 'artemisia',
    name: 'Artemisia Extract',
    botanical: 'Artemisia annua',
    family: 'Asteraceae',
    partUsed: 'Aerial Parts / Leaves',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Immune support, antiparasitic',
    supply: 'On Request',
    benefits: ['Supports immune system function', 'Exhibits antiparasitic activity'],
    color: 'from-teal-50 to-cyan-50',
    accent: '#00695c',
    image: 'https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=500&q=80',
  },
  {
    id: 'bromelain',
    name: 'Bromelain – 2400 GDU',
    botanical: 'Ananas comosus (Pineapple)',
    family: 'Bromeliaceae',
    partUsed: 'Stem (Stem Bromelain)',
    extraction: 'Enzyme Activity: 2400 GDU/g',
    solvent: 'Food / Nutraceutical / Pharmaceutical',
    usage: 'Protein digestion, gut health',
    supply: 'On Request',
    benefits: ['Aids protein digestion', 'Supports gut and digestive health'],
    color: 'from-yellow-50 to-orange-50',
    accent: '#f57f17',
    image: 'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=500&q=80',
  },
  {
    id: 'birchlef',
    name: 'Birch Leaf Extract',
    botanical: 'Betula pendula / Betula pubescens',
    family: 'Betulaceae',
    partUsed: 'Leaves',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Detoxification, urinary tract',
    supply: 'On Request',
    benefits: ['Supports detoxification and fluid balance', 'Helps maintain urinary tract health'],
    color: 'from-green-50 to-yellow-50',
    accent: '#827717',
    image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=500&q=80',
  },
  {
    id: 'glutathione',
    name: 'L Glutathione Reduced',
    botanical: 'L-Glutathione (Reduced Form)',
    family: 'C₁₀H₁₇N₃O₆S · MW: 307.32',
    partUsed: 'Synthesised Active Compound',
    extraction: 'Nutraceutical / Pharmaceutical / Cosmetic',
    solvent: 'As per grade',
    usage: 'Antioxidant, liver protection, skin brightening',
    supply: 'On Request',
    benefits: ['Powerful antioxidant support', 'Helps detoxification and liver protection'],
    color: 'from-purple-50 to-violet-50',
    accent: '#6a1b9a',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&q=80',
  },
  {
    id: 'shilajit',
    name: 'Shilajit Extract',
    botanical: 'Natural Himalayan Shilajit',
    family: 'Purified Mineral Resin Extract',
    partUsed: 'Mineral Resin',
    extraction: 'Ayurvedic / Nutraceutical',
    solvent: 'As per grade',
    usage: 'Energy, stamina, vitality',
    supply: 'On Request',
    benefits: ['Supports energy, stamina, and vitality', 'Enhances strength and endurance'],
    color: 'from-stone-50 to-amber-50',
    accent: '#4a3728',
    image: 'https://images.unsplash.com/photo-1491555103944-7c647fd857e6?w=500&q=80',
  },
  {
    id: 'devilsclaw',
    name: "Devil's Claw Extract",
    botanical: 'Harpagophytum procumbens',
    family: 'Pedaliaceae',
    partUsed: 'Secondary Tuber (Root)',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Joint comfort, inflammation',
    supply: 'On Request',
    benefits: ['Supports joint comfort and mobility', 'Helps reduce inflammation and stiffness'],
    color: 'from-pink-50 to-rose-50',
    accent: '#880e4f',
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80',
  },
  {
    id: 'asafoetida',
    name: 'Asafoetida Extract',
    botanical: 'Ferula assa-foetida',
    family: 'Apiaceae',
    partUsed: 'Oleogum Resin',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Digestion, gas, bloating',
    supply: 'On Request',
    benefits: ['Supports digestion and relieves gas and bloating', 'Helps reduce intestinal spasms and discomfort'],
    color: 'from-amber-50 to-yellow-50',
    accent: '#b45309',
    image: 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500&q=80',
  },
  {
    id: 'muirapuama',
    name: 'Muira Puama Extract',
    botanical: 'Ptychopetalum olacoides',
    family: 'Olacaceae',
    partUsed: 'Root Bark / Wood',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Libido, sexual wellness, energy',
    supply: 'On Request',
    benefits: ['Supports libido and sexual wellness', 'Enhances energy and physical stamina'],
    color: 'from-green-50 to-olive-50',
    accent: '#4caf50',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=500&q=80',
  },
  {
    id: 'ajwain',
    name: 'Ajwain Seed Extract',
    botanical: 'Trachyspermum ammi',
    family: 'Apiaceae',
    partUsed: 'Seeds',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Digestion, gas relief',
    supply: 'On Request',
    benefits: ['Supports digestion and relieves gas and bloating', 'Helps reduce indigestion and stomach discomfort'],
    color: 'from-lime-50 to-green-50',
    accent: '#33691e',
    image: 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=500&q=80',
  },
  {
    id: 'applepowder',
    name: 'Apple Powder',
    botanical: 'Malus domestica',
    family: 'Rosaceae',
    partUsed: 'Fruit (Pulp with/without peel)',
    extraction: 'Spray-dried / Freeze-dried',
    solvent: 'Maltodextrin (optional)',
    usage: 'Natural fibre, nutrition',
    supply: 'On Request',
    benefits: ['Provides natural fiber and nutrition', 'Supports digestive and gut health'],
    color: 'from-red-50 to-pink-50',
    accent: '#c62828',
    image: 'https://images.unsplash.com/photo-1570913149827-d2ac84ab3f9a?w=500&q=80',
  },
  {
    id: 'celeryseed',
    name: 'Celery Seed Extract',
    botanical: 'Apium graveolens',
    family: 'Apiaceae',
    partUsed: 'Seeds',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Joint comfort, uric acid levels',
    supply: 'On Request',
    benefits: ['Supports joint comfort and mobility', 'Helps manage uric acid levels'],
    color: 'from-green-50 to-emerald-50',
    accent: '#1b5e20',
    image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=500&q=80',
  },
  {
    id: 'piperine',
    name: 'Piperine Extract',
    botanical: 'Piper nigrum L.',
    family: 'Piperaceae',
    partUsed: 'Fruit (Peppercorns)',
    extraction: 'Solvent extraction',
    solvent: 'Ethanol / Food-grade solvent',
    usage: 'Bioavailability enhancer, digestion',
    supply: 'On Request',
    benefits: ['Enhances bioavailability of nutrients and herbs', 'Supports digestion and metabolism'],
    color: 'from-stone-50 to-gray-50',
    accent: '#212121',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=500&q=80',
  },
  {
    id: 'oliveleaf',
    name: 'Olive Leaf Extract',
    botanical: 'Olea europaea L.',
    family: 'Oleaceae',
    partUsed: 'Leaves',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Immune health, antioxidant',
    supply: 'On Request',
    benefits: ['Supports immune system health', 'Provides antioxidant protection'],
    color: 'from-olive-50 to-green-50',
    accent: '#558b2f',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=500&q=80',
  },
  {
    id: 'amaltas',
    name: 'Amaltas Extract',
    botanical: 'Cassia fistula',
    family: 'Fabaceae',
    partUsed: 'Fruit Pulp / Pods',
    extraction: 'Aqueous / Hydro-alcoholic',
    solvent: 'Water / Ethanol',
    usage: 'Natural laxative, digestive health',
    supply: 'On Request',
    benefits: ['Acts as a mild natural laxative', 'Supports digestive health and bowel regularity'],
    color: 'from-yellow-50 to-amber-50',
    accent: '#f59e0b',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500&q=80',
  },
];

const medicinalHerbs = [
  // Roots & Rhizomes
  {
    id: 'licorice',
    name: 'Licorice Root',
    botanical: 'Glycyrrhiza glabra L.',
    category: 'Roots & Rhizomes',
    form: 'Dried Root / Cut & Sifted / Powder',
    partUsed: 'Root & Rhizome',
    grade: 'Herbal Extract / Raw Herbal Material',
    benefits: ['Supports digestive comfort', 'Helps maintain respiratory health', 'Supports immune balance', 'Traditionally used for liver wellness'],
    image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=500&q=80',
  },
  {
    id: 'turmeric',
    name: 'Turmeric',
    botanical: 'Curcuma longa L.',
    category: 'Roots & Rhizomes',
    form: 'Whole / Cut & Sifted / Powder',
    partUsed: 'Rhizome',
    grade: 'Food / Nutraceutical / Cosmetic',
    benefits: ['Supports joint and mobility comfort', 'Natural antioxidant support', 'Helps maintain healthy digestion', 'Supports immune balance'],
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500&q=80',
  },
  {
    id: 'ginger',
    name: 'Ginger',
    botanical: 'Zingiber officinale Roscoe',
    category: 'Roots & Rhizomes',
    form: 'Whole / Dried Slices / Cut & Sifted / Powder',
    partUsed: 'Rhizome',
    grade: 'Food / Nutraceutical / Cosmetic',
    benefits: ['Supports healthy digestion', 'Helps maintain nausea and stomach comfort', 'Natural antioxidant support', 'Traditionally used for joint and muscle comfort'],
    image: 'https://images.unsplash.com/photo-1615485500704-8e3b5b6c85d4?w=500&q=80',
  },
  {
    id: 'ashwagandha',
    name: 'Ashwagandha',
    botanical: 'Withania somnifera (L.) Dunal',
    category: 'Roots & Rhizomes',
    form: 'Whole Root / Cut & Sifted / Powder',
    partUsed: 'Root',
    grade: 'Nutraceutical / Food / Cosmetic',
    benefits: ['Helps support stress management and relaxation', 'Supports energy, stamina, and vitality', 'Helps maintain mental focus and clarity', 'Supports immune balance'],
    image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=500&q=80',
  },
  {
    id: 'valerian',
    name: 'Valerian Root',
    botanical: 'Valeriana officinalis',
    category: 'Roots & Rhizomes',
    form: 'Dried Root / Cut Root / Powder',
    partUsed: 'Root & Rhizome',
    grade: 'Nutraceutical / Herbal',
    benefits: ['Supports relaxation and mental calmness', 'Helps promote natural sleep quality', 'Assists in stress and anxiety management', 'Contributes to nervous system balance'],
    image: 'https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0?w=500&q=80',
  },
  {
    id: 'dandelionroot',
    name: 'Dandelion Root',
    botanical: 'Taraxacum officinale',
    category: 'Roots & Rhizomes',
    form: 'Whole Root / Cut & Sifted / Powder',
    partUsed: 'Root',
    grade: 'Nutraceutical / Food',
    benefits: ['Supports liver health and natural detoxification', 'Aids digestion and appetite', 'Helps maintain healthy fluid balance'],
    image: 'https://images.unsplash.com/photo-1559181567-c3190ca9d5db?w=500&q=80',
  },
  {
    id: 'burdock',
    name: 'Burdock Root',
    botanical: 'Arctium lappa',
    category: 'Roots & Rhizomes',
    form: 'Whole Root / Cut & Sifted / Powder',
    partUsed: 'Root',
    grade: 'Nutraceutical / Food',
    benefits: ['Supports natural detoxification', 'Helps maintain digestive health', 'Contributes to skin health and purification'],
    image: 'https://images.unsplash.com/photo-1502735756380-5b0a63caa33e?w=500&q=80',
  },
  {
    id: 'chicory',
    name: 'Chicory Root',
    botanical: 'Cichorium intybus',
    category: 'Roots & Rhizomes',
    form: 'Whole Root / Cut & Sifted / Powder',
    partUsed: 'Root',
    grade: 'Food / Nutraceutical',
    benefits: ['Supports digestive health', 'Natural source of prebiotic inulin', 'Helps maintain gut microbiome balance'],
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500&q=80',
  },
  // Leaves
  {
    id: 'tulsi',
    name: 'Tulsi / Holy Basil',
    botanical: 'Ocimum sanctum L.',
    category: 'Leaves',
    form: 'Whole Leaves / Cut & Sifted / Powder',
    partUsed: 'Leaves',
    grade: 'Food / Nutraceutical / Herbal Tea / Cosmetic',
    benefits: ['Supports respiratory and throat comfort', 'Helps support immune balance', 'Natural antioxidant support', 'Traditionally used for stress and mental clarity'],
    image: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f46e?w=500&q=80',
  },
  {
    id: 'moringa',
    name: 'Moringa Leaf',
    botanical: 'Moringa oleifera Lam.',
    category: 'Leaves',
    form: 'Whole Leaves / Cut & Sifted / Powder',
    partUsed: 'Leaves',
    grade: 'Food / Nutraceutical / Herbal Tea / Cosmetic',
    benefits: ['Rich source of natural nutrients and antioxidants', 'Supports immune balance', 'Helps maintain energy and vitality', 'Supports digestive wellness'],
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80',
  },
  {
    id: 'peppermint',
    name: 'Peppermint',
    botanical: 'Mentha piperita L.',
    category: 'Leaves',
    form: 'Whole Leaves / Cut & Sifted / Powder',
    partUsed: 'Leaves',
    grade: 'Food / Nutraceutical / Herbal Tea / Cosmetic',
    benefits: ['Supports digestive comfort', 'Helps relieve bloating and gas', 'Provides a cooling and refreshing effect', 'Supports respiratory and throat comfort'],
    image: 'https://images.unsplash.com/photo-1628771065518-0d82f1938462?w=500&q=80',
  },
  {
    id: 'spearmint',
    name: 'Spearmint',
    botanical: 'Mentha spicata L.',
    category: 'Leaves',
    form: 'Whole Leaves / Cut & Sifted / Powder',
    partUsed: 'Leaves',
    grade: 'Food / Nutraceutical / Herbal Tea / Cosmetic',
    benefits: ['Supports healthy digestion', 'Helps reduce bloating and stomach discomfort', 'Supports oral and breath freshness'],
    image: 'https://images.unsplash.com/photo-1571155052497-b9dcee2e1bdb?w=500&q=80',
  },
  {
    id: 'senna',
    name: 'Senna Leaf',
    botanical: 'Cassia angustifolia Vahl',
    category: 'Leaves',
    form: 'Whole Leaves / Cut & Sifted / Powder',
    partUsed: 'Leaves',
    grade: 'Food / Nutraceutical / Herbal',
    benefits: ['Traditionally used to support bowel regularity', 'Helps promote digestive movement', 'Widely used in herbal cleansing formulations'],
    image: 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?w=500&q=80',
  },
  {
    id: 'neem',
    name: 'Neem Leaf',
    botanical: 'Azadirachta indica A. Juss.',
    category: 'Leaves',
    form: 'Whole Leaves / Cut & Sifted / Powder',
    partUsed: 'Leaves',
    grade: 'Food / Nutraceutical / Herbal / Cosmetic',
    benefits: ['Supports natural immune defense', 'Promotes skin health and helps maintain clear skin', 'Aids blood purification and internal detox support'],
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=500&q=80',
  },
  {
    id: 'lemonbalm',
    name: 'Lemon Balm',
    botanical: 'Melissa officinalis L.',
    category: 'Leaves',
    form: 'Whole Leaves / Cut & Sifted / Powder',
    partUsed: 'Leaves',
    grade: 'Food / Nutraceutical / Herbal Tea / Cosmetic',
    benefits: ['Helps promote calmness and relaxation', 'Supports mental clarity and focus', 'Supports digestive comfort'],
    image: 'https://images.unsplash.com/photo-1617191497636-50a93f2f00cd?w=500&q=80',
  },
  {
    id: 'sage',
    name: 'Sage',
    botanical: 'Salvia officinalis L.',
    category: 'Leaves',
    form: 'Whole Leaves / Cut & Sifted / Powder',
    partUsed: 'Leaves',
    grade: 'Food / Nutraceutical / Herbal Tea / Cosmetic',
    benefits: ['Supports digestive comfort', 'Helps maintain oral and throat health', 'Supports memory and cognitive wellness'],
    image: 'https://images.unsplash.com/photo-1600857062241-98e5dba7f46e?w=500&q=80',
  },
  // Herbal Flowers
  {
    id: 'chamomile',
    name: 'Chamomile',
    botanical: 'Matricaria chamomilla L.',
    category: 'Herbal Flowers',
    form: 'Whole Flowers / Cut & Sifted / Powder',
    partUsed: 'Flowers',
    grade: 'Food / Nutraceutical / Herbal Tea / Cosmetic',
    benefits: ['Helps promote relaxation and restful sleep', 'Supports digestive comfort', 'Helps soothe stress and nervous tension', 'Supports skin soothing and calming'],
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=500&q=80',
  },
  {
    id: 'hibiscus',
    name: 'Hibiscus',
    botanical: 'Hibiscus sabdariffa L.',
    category: 'Herbal Flowers',
    form: 'Whole Calyces / Cut & Sifted / Powder',
    partUsed: 'Calyces',
    grade: 'Food / Nutraceutical / Herbal Tea / Cosmetic',
    benefits: ['Rich in natural antioxidants', 'Supports heart and cardiovascular wellness', 'Supports hydration and refreshing wellness drinks'],
    image: 'https://images.unsplash.com/photo-1597302822771-7f0aa3fc7c77?w=500&q=80',
  },
  {
    id: 'calendula',
    name: 'Calendula',
    botanical: 'Calendula officinalis L.',
    category: 'Herbal Flowers',
    form: 'Whole Flowers / Petals / Cut & Sifted / Powder',
    partUsed: 'Flowers (Petals / Flower Heads)',
    grade: 'Food / Nutraceutical / Herbal / Cosmetic',
    benefits: ['Supports skin soothing and repair', 'Helps maintain healthy wound and tissue care', 'Supports digestive comfort'],
    image: 'https://images.unsplash.com/photo-1599778150914-88e98e0c3a3e?w=500&q=80',
  },
  {
    id: 'lavender',
    name: 'Lavender',
    botanical: 'Lavandula angustifolia Mill.',
    category: 'Herbal Flowers',
    form: 'Whole Flowers / Buds / Cut & Sifted / Powder',
    partUsed: 'Flowers (Buds)',
    grade: 'Food / Nutraceutical / Herbal Tea / Cosmetic',
    benefits: ['Helps promote relaxation and calmness', 'Supports stress management and restful sleep', 'Widely used in aromatherapy and skincare applications'],
    image: 'https://images.unsplash.com/photo-1499578124509-1611b77778c8?w=500&q=80',
  },
  {
    id: 'elderflower',
    name: 'Elderflower',
    botanical: 'Sambucus nigra L.',
    category: 'Herbal Flowers',
    form: 'Whole Flowers / Cut & Sifted / Powder',
    partUsed: 'Flowers',
    grade: 'Food / Nutraceutical / Herbal Tea / Cosmetic',
    benefits: ['Supports respiratory and sinus comfort', 'Helps maintain immune balance', 'Natural antioxidant support'],
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=80',
  },
];

export default function Herbal() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = (activeTab === 'herbs' || activeTab === 'all')
    ? ['All', ...new Set(medicinalHerbs.map(h => h.category))]
    : [];

  const filteredExtracts = herbalExtracts.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.botanical.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredHerbs = medicinalHerbs.filter(item =>
    (selectedCategory === 'All' || item.category === selectedCategory) &&
    (item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.botanical.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-cream-50 pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-forest-900 via-forest-800 to-forest-950 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cream-400/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-forest-400/10 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-cream-200 text-sm font-medium mb-6"
          >
            <Leaf className="w-4 h-4 text-green-400" />
            Nature&apos;s Wisdom, Science-Backed
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl md:text-7xl font-bold text-cream-100 leading-tight mb-8"
          >
            The <span className="text-cream-300">Herbal</span> Encyclopedia
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-forest-200 max-w-2xl mx-auto leading-relaxed"
          >
            Explore our comprehensive repository of pure herbal extracts and medicinal plants.
            From ancient Ayurvedic roots to modern botanical extracts.
          </motion.p>
        </div>
      </section>

      {/* Navigation & Controls */}
      <section className="sticky top-20 z-30 bg-white/80 backdrop-blur-xl border-b border-cream-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Tabs */}
            <div className="flex p-1 bg-cream-100 rounded-2xl w-full md:w-auto">
              <button
                onClick={() => { setActiveTab('all'); setSelectedCategory('All'); }}
                className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'all' ? 'bg-white text-forest-800 shadow-md' : 'text-gray-500 hover:text-forest-700'
                  }`}
              >
                All
              </button>
              <button
                onClick={() => { setActiveTab('extracts'); setSelectedCategory('All'); }}
                className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'extracts' ? 'bg-white text-forest-800 shadow-md' : 'text-gray-500 hover:text-forest-700'
                  }`}
              >
                Herbal Extracts
              </button>
              <button
                onClick={() => { setActiveTab('herbs'); setSelectedCategory('All'); }}
                className={`flex-1 md:flex-none px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'herbs' ? 'bg-white text-forest-800 shadow-md' : 'text-gray-500 hover:text-forest-700'
                  }`}
              >
                Medicinal Herbs
              </button>
            </div>

            {/* Search & Filter */}
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="relative flex-1 md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search botanical..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-cream-50 border border-cream-200 rounded-xl text-sm outline-none focus:border-forest-500 transition-all"
                />
              </div>

              {(activeTab === 'herbs' || activeTab === 'all') && (
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="pl-10 pr-8 py-2.5 bg-cream-50 border border-cream-200 rounded-xl text-sm outline-none focus:border-forest-500 transition-all appearance-none cursor-pointer"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <AnimatePresence mode="wait">
          {(activeTab === 'extracts' || activeTab === 'all') && (
            <motion.div
              key="extracts-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-16"
            >
              {activeTab === 'all' && (
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="font-heading text-3xl font-bold text-forest-900 shrink-0">Herbal Extracts</h2>
                  <div className="h-px bg-cream-200 flex-1"></div>
                </div>
              )}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {filteredExtracts.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`bg-gradient-to-br ${item.color} rounded-[2.5rem] overflow-hidden border border-white/50 shadow-xl group hover:shadow-2xl transition-all duration-500`}
                  >
                    <div className="flex flex-col md:flex-row h-full">
                      {/* Image Section */}
                      <div className="md:w-2/5 relative h-64 md:h-auto overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                      </div>

                      {/* Content Section */}
                      <div className="md:w-3/5 p-8 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="font-heading text-2xl font-bold text-gray-900 leading-tight mb-1">{item.name}</h3>
                              <p className="text-sm font-medium italic opacity-70" style={{ color: item.accent }}>{item.botanical}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/50 backdrop-blur-sm self-start">
                              <Droplets className="w-5 h-5" style={{ color: item.accent }} />
                            </div>
                          </div>

                          <div className="space-y-3 mb-6">
                            <div className="flex items-center gap-3 text-xs">
                              <span className="font-bold uppercase tracking-wider text-gray-400 w-24">Family</span>
                              <span className="font-medium text-gray-700">{item.family}</span>
                            </div>
                            <div className="flex items-center gap-3 text-xs">
                              <span className="font-bold uppercase tracking-wider text-gray-400 w-24">Part Used</span>
                              <span className="font-medium text-gray-700">{item.partUsed}</span>
                            </div>
                            <div className="flex items-center gap-3 text-xs">
                              <span className="font-bold uppercase tracking-wider text-gray-400 w-24">Extraction</span>
                              <span className="font-medium text-gray-700">{item.extraction}</span>
                            </div>
                          </div>

                          <div className="p-4 bg-white/40 rounded-2xl backdrop-blur-sm border border-white/50 mb-6">
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-2">
                              <Heart className="w-3 h-3" /> Key Benefits
                            </p>
                            <ul className="space-y-1.5">
                              {item.benefits.map((b, i) => (
                                <li key={i} className="text-xs text-gray-700 flex items-start gap-2">
                                  <div className="w-1 h-1 rounded-full bg-forest-500 mt-1.5"></div>
                                  {b}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-black/5">
                          <div className="text-[10px] uppercase font-bold tracking-widest text-gray-400">
                            Supply: <span className="text-gray-900">{item.supply}</span>
                          </div>
                          <Link
                            to="/contact"
                            className="px-4 py-2 rounded-xl text-xs font-bold text-white shadow-lg transform hover:-translate-y-0.5 transition-all text-center"
                            style={{ backgroundColor: item.accent }}
                          >
                            Enquire Now
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {(activeTab === 'herbs' || activeTab === 'all') && (
            <motion.div
              key="herbs-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {activeTab === 'all' && (
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="font-heading text-3xl font-bold text-forest-900 shrink-0">Medicinal Herbs</h2>
                  <div className="h-px bg-cream-200 flex-1"></div>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 gap-8">
                {filteredHerbs.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-[2rem] p-4 border border-cream-200 shadow-sm hover:shadow-xl transition-all duration-500 group"
                  >
                    <div className="aspect-[4/5] rounded-[1.5rem] overflow-hidden mb-6 relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-bold text-forest-800 uppercase tracking-widest shadow-sm">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    <div className="px-2">
                      <h3 className="font-heading text-xl font-bold text-forest-900 mb-1">{item.name}</h3>
                      <p className="text-sm font-medium italic text-forest-600 mb-4">{item.botanical}</p>

                      <div className="space-y-3 pt-4 border-t border-cream-100">
                        <div className="flex items-center gap-2">
                          <Package className="w-3.5 h-3.5 text-cream-600" />
                          <span className="text-xs text-gray-500"><span className="font-bold text-gray-700">Form:</span> {item.form}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Ruler className="w-3.5 h-3.5 text-cream-600" />
                          <span className="text-xs text-gray-500"><span className="font-bold text-bold text-gray-700">Grade:</span> {item.grade}</span>
                        </div>

                        <div className="mt-4">
                          <div className="flex flex-wrap gap-1.5">
                            {item.benefits.map((b, i) => (
                              <span key={i} className="text-[10px] bg-forest-50 text-forest-700 px-2 py-1 rounded-md font-medium leading-tight">
                                {b}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer Info */}

    </div>
  );
}
