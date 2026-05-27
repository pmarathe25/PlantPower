/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  HelpCircle,
  CircleAlert,
  CheckCircle2,
  Bookmark,
  Waves,
  Sparkle,
  Shirt,
  Flame,
  Droplets,
  Brush
} from 'lucide-react';

interface HygieneItem {
  id: string;
  category: 'Dental Care' | 'Bathing & Body' | 'Garments & Sheets';
  title: string;
  description: string;
  benefit: string;
  recommendedTime: string;
  completed: boolean;
}

export default function Hygiene() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [items, setItems] = useState<HygieneItem[]>([
    {
      id: 'hy_tongue_scrape',
      category: 'Dental Care',
      title: 'Morning Tongue scraping',
      description: 'Use a copper or stainless steel scraper from the back to the front of the tongue 4-5 times immediately upon waking.',
      benefit: 'Clears toxic sulfur gas-producing anaerobic bacteria that thrive on plant fiber residues overnight.',
      recommendedTime: 'Immediately upon waking',
      completed: false
    },
    {
      id: 'hy_swish_post_acid',
      category: 'Dental Care',
      title: 'Post-Acidic Meal Water Swish',
      description: 'Swish pure warm water vigorously for 30 seconds within 10 minutes of consuming high-citric items like oranges, lemon juice, or tomatoes.',
      benefit: 'Neutralizes localized low pH values which soften teeth enamel, letting the calcium-bound saliva remineralize structural minerals before brushing.',
      recommendedTime: '10 mins after meals',
      completed: false
    },
    {
      id: 'hy_brush_soft',
      category: 'Dental Care',
      title: 'Acoustic / Soft Gum Brushing',
      description: 'Brush at a 45-degree angle targeting the sulcus (gumline) with ultra-soft bristles and non-abrasive mineral toothpaste.',
      benefit: 'Removes bacterial plaque film without creating mechanical abrasion channels in the delicate cementum layer.',
      recommendedTime: 'Morning & Night bedtimes',
      completed: false
    },
    {
      id: 'hy_night_floss',
      category: 'Dental Care',
      title: 'Interdental Flossing / Waterpick',
      description: 'Floss using light hugging motions along the side walls of every tooth down to the sulcus.',
      benefit: 'Prevents localized anaerobic pockets and reduces systemic microbial vascular irritation linked to coronary inflammation.',
      recommendedTime: 'Before bedtime',
      completed: false
    },
    {
      id: 'hy_salt_rinse',
      category: 'Dental Care',
      title: 'Warm Salt Water Rinse',
      description: 'Dissolve half a teaspoon of natural sea salt in warm water, swish for 30 seconds, and spit out.',
      benefit: 'Acts as a natural mild antiseptic that shrinks oral tissue swelling and lowers volatile sulfur gas deposits.',
      recommendedTime: 'Mid-day/After lunch',
      completed: false
    },
    {
      id: 'hy_dry_brushing',
      category: 'Bathing & Body',
      title: 'Lymphatic Dry Skin Brushing',
      description: 'Use a natural stiff-bristled brush to gently stroke dry skin in sweeping motions towards the heart before entering the shower.',
      benefit: 'Promotes deep lymphatic flow drainage, removes accumulated micro-epidermal cells, and boosts skin-deep microcirculation.',
      recommendedTime: 'Pre-shower morning',
      completed: false
    },
    {
      id: 'hy_contrast_shower',
      category: 'Bathing & Body',
      title: 'Contrast Thermal Shower',
      description: 'Alternate between 30 seconds of cold water and 1 minute of warm water three times during your normal body bath.',
      benefit: 'Triggers vascular contraction waves that flush exercise lactic acid and elevate immune cell responsiveness.',
      recommendedTime: 'Post-workout / Morning',
      completed: false
    },
    {
      id: 'hy_scrub_folds',
      category: 'Bathing & Body',
      title: 'Botanical Skin pH-Balanced Wash',
      description: 'Wash skin folds and high-sweat zones with a natural, fragrance-free, mildly acidic botanical cleanser.',
      benefit: 'Clears hyper-accumulated sweat salts and maintains the protective skin acid mantle intact against dermic pathogens.',
      recommendedTime: 'Daily shower',
      completed: false
    },
    {
      id: 'hy_foot_soak',
      category: 'Bathing & Body',
      title: 'Epsom Salt Muscle Foot Bath',
      description: 'Soak feet in warm water infused with mineral-rich epsom salts (magnesium sulfate) for 15 minutes.',
      benefit: 'Relieves mechanical foot arch strain from intensive running and absorbs dermal magnesium ions.',
      recommendedTime: 'Evening rest',
      completed: false
    },
    {
      id: 'hy_towels_change',
      category: 'Garments & Sheets',
      title: 'Microfiber Towel & Facecloth Swap',
      description: 'Change face washcloths every 2 days, and exchange wet body bath towels every 3 days.',
      benefit: 'Significantly cuts down on sebum-feeding Cutibacterium acnes spore clusters that aggregate from standard overnight skin cycles.',
      recommendedTime: 'Every 2-3 days',
      completed: false
    },
    {
      id: 'hy_pillowcase_refresh',
      category: 'Garments & Sheets',
      title: 'Pillowcase Weekly Sanitization',
      description: 'Swap out and wash sleeping pillowcases once a week on a hot temperature cycle.',
      benefit: 'Prevents transfers of accumulated facial sebum oils and night micro-pores sweat back to resting skin.',
      recommendedTime: 'Weekly cycle',
      completed: false
    },
    {
      id: 'hy_sheets_wash',
      category: 'Garments & Sheets',
      title: 'Full Bedding Hot Wash',
      description: 'Wash full set of linen and bed-sheets at 60°C to destroy micro-dust mites and skin-flake residues.',
      benefit: 'Enhances nighttime allergy barrier protection and keeps sleep breathing pathways clear.',
      recommendedTime: 'Bi-weekly swap',
      completed: false
    },
    {
      id: 'hy_gym_gear',
      category: 'Garments & Sheets',
      title: 'Post-Workout Apparel Extraction',
      description: 'Immediately bag and wash damp technical fitness shirts and tights after completing active exercise.',
      benefit: 'Interrupts fungal tinea sports rash propagation facilitated by warm sweaty synthetic blends.',
      recommendedTime: 'Post-exercise immediately',
      completed: false
    }
  ]);

  const [faqOpenIdx, setFaqOpenIdx] = useState<number | null>(null);

  const handleToggleCompleted = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const filteredItems = selectedCategory === 'All' 
    ? items 
    : items.filter((item) => item.category === selectedCategory);

  const completedCount = items.filter((i) => i.completed).length;

  const faqs = [
    {
      q: 'Why swish water instead of brushing teeth immediately after citrus fruit?',
      a: 'Squeezing raw lemon juice or eating grapefruit is highly loaded with citric acid (drops oral pH down to ~2.5). This transient acid bath temporarily leeches calcium ions out of the hydroxyapatite crystal network of your teeth, softening the enamel. Brushing immediately with an abrasive toothbrush mechanically gouges out these weakened layers. Swishing with water neutralizes the acid instantly. Brushing must be delayed for at least 30 minutes to allow natural saliva calcium to harden the enamel back!'
    },
    {
      q: 'Does tongue scraping improve general digestion?',
      a: 'Absolutely! Oral health is the literal gateway to digestive chemistry. Scraping the tongue activates taste-bud receptors (especially bitter receptors) that tell the stomach to release hydrochloric digestive acid and salivary amylase enzymes, facilitating absorption of complex high-fiber lentils and grains.'
    },
    {
      q: 'What type of toothpaste is best for a high-fruit diet?',
      a: 'Look for toothpastes containing Nano-Hydroxyapatite (n-HAp) instead of standard aggressive silica. n-HAp is an identical synthetic mineral matching human calcium matrix, which actively crawls into enamel micro-fissures to crystalline seal and protect exposed root dentin.'
    }
  ];

  const categories = ['All', 'Dental Care', 'Bathing & Body', 'Garments & Sheets'];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex items-center space-x-3 border-b border-clay pb-2">
        <Sparkles className="w-6 h-6 text-sage" />
        <div>
          <h2 className="font-serif font-bold text-2xl text-[#2d2a26] tracking-tight">Evidence-Based Hygiene Tool</h2>
          <p className="text-xs text-stone-400 font-medium">Protect enamel from nutritious acidic citric dressings and clear sulfur anaerobic films.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN: Educational Card on the dental pH scale */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#faf9f6] border border-clay rounded-[28px] p-6 shadow-sm space-y-4">
            <h4 className="font-serif font-bold text-[#2d2a26] text-base flex items-center gap-1.5 animate-pulse">
              <CircleAlert className="w-5 h-5 text-sage shrink-0" />
              The pH Vulnerability Scale
            </h4>

            <p className="text-xs text-[#525e52]/90 leading-relaxed font-sans font-medium">
              Human enamel demineralizes when local oral acidity drops below the critical <strong>5.5 pH</strong> threshold. Standard citrus juices, vinaigrettes, and tomato salads trigger drops down to <strong>2.0 pH</strong>.
            </p>

            <div className="space-y-2 font-mono text-[10px] bg-white rounded-2xl p-4 border border-clay">
              <div className="flex justify-between items-center text-clay-dark font-black">
                <span>PH 2.0 - 3.0 (Lemon / Grapefruit)</span>
                <span>Soft Enamel! ⚠️</span>
              </div>
              <div className="h-2 w-full bg-gradient-to-r from-[#c5a880] via-[#bcb88a] to-sage rounded-full" />
              <div className="flex justify-between items-center text-[#9c896d] font-bold">
                <span>PH 5.5 Critical Demineralization</span>
                <span>Transition Line</span>
              </div>
              <div className="flex justify-between items-center text-sage font-bold mt-1">
                <span>PH 7.0 Standard Saliva pH</span>
                <span>Active Healing Shield</span>
              </div>
            </div>

            <div className="bg-sand/60 p-3 rounded-xl border border-clay/60 text-xs text-[#423f3a] space-y-1">
              <strong className="block text-sage font-sans text-xs">Bio-Science Rule:</strong>
              <span>If your meal has acidic ingredients, log it! PlantPower automatically triggers a watermark toast in 10 minutes to protect gum mineral shells.</span>
            </div>
          </div>

          {/* FAQS lists */}
          <div className="bg-white border border-clay rounded-[28px] p-6 shadow-sm">
            <h4 className="font-serif font-bold text-[#2d2a26] text-base mb-4 flex items-center gap-1.5">
              <HelpCircle className="w-5 h-5 text-stone-500" />
              Bio-Hygiene Classroom
            </h4>

            <div className="space-y-3">
              {faqs.map((faq, idx) => (
                <div key={idx} className="border-b border-[#efebe3] pb-3 last:border-0 last:pb-0">
                  <button
                    id={`toggle_faq_btn_${idx}`}
                    onClick={() => setFaqOpenIdx(faqOpenIdx === idx ? null : idx)}
                    className="w-full text-left flex justify-between items-center text-xs font-bold text-[#423f3a] hover:text-sage transition gap-3 outline-none"
                  >
                    <span>{faq.q}</span>
                    <span className="text-[10px] text-stone-400 shrink-0">{faqOpenIdx === idx ? '▲' : '▼'}</span>
                  </button>
                  {faqOpenIdx === idx && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      className="text-[11px] leading-relaxed text-stone-550 mt-2 pr-1 font-medium bg-[#faf9f6] p-2.5 rounded-lg border border-clay/55"
                    >
                      {faq.a}
                    </motion.p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Checklist and Logs (2 columns span) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-clay rounded-[28px] p-6 md:p-8 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-[#efebe3]">
              <div>
                <h3 className="font-serif font-bold text-[#2d2a26] text-lg">Daily Hygiene Log</h3>
                <p className="text-xs text-stone-400 font-medium font-sans">Tick off scientific practices throughout your day to build biological integrity.</p>
              </div>

              <div className="text-xs font-bold bg-sand text-sage-dark px-3 py-1 rounded-lg border border-clay shrink-0 select-none">
                Logged: {completedCount} / {items.length} completed
              </div>
            </div>

            {/* Category selection horizontal tabs */}
            <div className="flex flex-wrap gap-1 bg-[#efebe3] p-1 rounded-2xl border border-clay">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    id={`filter_hygiene_cat_${cat.toLowerCase().replace(/\s+/g, '_')}`}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap outline-none flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-white text-sage-dark shadow-sm border border-clay/20'
                        : 'text-stone-500 hover:text-[#2d2a26]'
                    }`}
                  >
                    {cat === 'Dental Care' && <Brush className="w-3.5 h-3.5 md:inline hidden" />}
                    {cat === 'Bathing & Body' && <Waves className="w-3.5 h-3.5 md:inline hidden" />}
                    {cat === 'Garments & Sheets' && <Shirt className="w-3.5 h-3.5 md:inline hidden" />}
                    <span>{cat}</span>
                    <span className="text-[10px] opacity-60 font-mono">
                      ({cat === 'All' ? items.length : items.filter(i => i.category === cat).length})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Render items list */}
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    key={item.id}
                    className={`p-4 rounded-2xl border flex items-start gap-4 transition duration-200 ${
                      item.completed
                        ? 'bg-stone-50/70 border-stone-200/55 opacity-60'
                        : 'bg-white border-clay hover:border-sage shadow-xs'
                    }`}
                  >
                    {/* Complete interactive checkbox wrapper */}
                    <button
                      id={`toggle_hygiene_btn_${item.id}`}
                      onClick={() => handleToggleCompleted(item.id)}
                      className={`mt-1.5 h-5.5 w-5.5 rounded-lg border flex items-center justify-center shrink-0 transition-all cursor-pointer outline-none ${
                        item.completed
                          ? 'bg-sage border-sage text-white shadow-sm'
                          : 'bg-white border-clay hover:border-sage text-stone-300'
                      }`}
                    >
                      {item.completed && <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />}
                    </button>

                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4">
                        <h4 className={`text-sm font-serif font-bold text-[#2d2a26] break-words ${item.completed ? 'line-through text-stone-400' : ''}`}>
                          {item.title}
                        </h4>
                        <span className="text-[9px] font-mono bg-[#efebe3] border border-clay px-2 py-0.5 rounded-md font-bold uppercase text-sage shrink-0 w-max self-start sm:self-center">
                          🕒 {item.recommendedTime}
                        </span>
                      </div>
                      
                      <p className="text-xs leading-relaxed text-stone-550 font-medium">
                        {item.description}
                      </p>

                      <div className="text-[11px] text-sage-dark font-semibold bg-sand px-2.5 py-1.5 rounded-xl border border-clay/55 flex items-start gap-2">
                        <Sparkle className="w-3.5 h-3.5 text-sage shrink-0 mt-0.5" />
                        <span className="leading-relaxed">Benefit: {item.benefit}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {filteredItems.length === 0 && (
                <div className="py-12 text-center text-xs text-stone-400 font-medium border border-dashed border-clay rounded-2xl bg-[#faf9f6]/30">
                  No hygiene tasks listed for this category section.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
