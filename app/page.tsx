"use client";

import { useState, useRef, useEffect, FC, KeyboardEvent } from 'react';

// Icon components
const Send: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>;
const X: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>;
const MessageCircle: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/></svg>;
const User: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const Building2: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 22V4a2 2 0 012-2h8a2 2 0 012 2v18zM6 12H4a2 2 0 00-2 2v6a2 2 0 002 2h2M18 9h2a2 2 0 012 2v9a2 2 0 01-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4"/></svg>;
const Store: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>;
const ShoppingBag: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/></svg>;
const Globe: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>;
const Package: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16.5 9.4l-9-5.19M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27,6.96 12,12.01 20.73,6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>;
const FileText: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>;
const Calendar: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>;
const MapPin: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>;
const Phone: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>;
const Mail: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>;
const ChevronRight: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9,18 15,12 9,6"/></svg>;
const Sparkles: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3zM5 19l.5 1.5L7 21l-1.5.5L5 23l-.5-1.5L3 21l1.5-.5L5 19z"/></svg>;
const Star: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26 12,2"/></svg>;
const Award: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="7"/><polyline points="8.21,13.89 7,23 12,20 17,23 15.79,13.88"/></svg>;
const Languages: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 8l6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6"/></svg>;
const ArrowLeft: FC<{className?: string}> = ({ className }) => <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>;

interface Message { type: 'bot' | 'user'; text: string; }
interface UserData { name?: string; email?: string; company?: string; phone?: string; customerType?: string; customerLabel?: string; region?: string; action?: string; }
interface Product { name: string; nameAr: string; thai: string; sizes: string; moq: string; price: string; }
interface CustomerType { id: string; icon: FC<{className?: string}>; label: string; desc: string; }

export default function TaoTongChatbot() {
  const [currentView, setCurrentView] = useState<'qr' | 'chat'>('qr');
  const [lang, setLang] = useState<'en' | 'ar'>('en');
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [stage, setStage] = useState('welcome');
  const [userData, setUserData] = useState<UserData>({});
  const [isTyping, setIsTyping] = useState(false);
  const [showPromo, setShowPromo] = useState(true);
  const [chatStarted, setChatStarted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const t = {
    en: {
      welcome: "🎉 Welcome to Tao Tong! Thailand's premium dried squid snacks since 2003.",
      helpText: "I'm here to help you discover our products and connect with our team. How can I assist you today?",
      iAmA: "I am a...", importer: "Importer / Distributor", importerDesc: "Bulk orders for distribution",
      retailer: "Retailer / Supermarket", retailerDesc: "Stock for retail sale", horeca: "HoReCa / F&B", horecaDesc: "Hotels, restaurants, cafes",
      ecommerce: "E-commerce / Online", ecommerceDesc: "Online retail platform", visitor: "Just Visiting", visitorDesc: "Learning about products",
      whichRegion: "Excellent! To serve you better, could you tell me which region you're from?",
      whatExplore: "Great! What would you like to explore?", products: "Our Products", pricing: "Pricing & MOQ",
      samples: "Get Samples", meeting: "Book Meeting", certs: "Certifications",
      productLine: "Here's our product lineup — all No MSG, No Preservatives, Halal Certified:",
      submitInquiry: "Submit Inquiry", yourName: "Your Name *", email: "Email Address *", company: "Company Name *", phone: "Phone (optional)",
      thankYou: "Thank you! 🎉 Our team will contact you within 24 hours.",
      boothInfo: "📍 Visit Booth #TT-2026 for FREE samples!", startChat: "Start Chat", whatsapp: "WhatsApp Us",
      callUs: "Call Us", emailUs: "Email Us", findBooth: "Find Our Booth", langSwitch: "عربي",
      freesamples: "FREE samples at Booth #TT-2026!", online: "Online at Dubai Exhibition 2026", typeMessage: "Type your message...",
      middleEast: "Middle East", europe: "Europe", asiaPacific: "Asia Pacific", americas: "Americas", africa: "Africa", other: "Other",
      backToMenu: "← Back to menu", getQuote: "Get Quote", requestSample: "Request Sample", scheduleMeeting: "Schedule Meeting",
      today: "Today", tomorrow: "Tomorrow", day3: "Day 3", contactArrange: "Contact me to arrange",
      qrTitle: "Welcome to Tao Tong", qrSubtitle: "Thailand's Premium Dried Squid Snacks",
      dubaiExpo: "Dubai Exhibition 2026", boothNumber: "Booth #TT-2026", scanConnect: "Scan or tap to connect with us",
    },
    ar: {
      welcome: "🎉 مرحباً بكم في تاو تونج! وجبات الحبار الفاخرة من تايلاند منذ 2003.",
      helpText: "أنا هنا لمساعدتك. كيف يمكنني مساعدتك اليوم؟",
      iAmA: "أنا...", importer: "مستورد / موزع", importerDesc: "طلبات بالجملة للتوزيع",
      retailer: "تاجر تجزئة", retailerDesc: "مخزون للبيع بالتجزئة", horeca: "فنادق ومطاعم", horecaDesc: "قطاع الضيافة",
      ecommerce: "تجارة إلكترونية", ecommerceDesc: "منصة بيع عبر الإنترنت", visitor: "زائر فقط", visitorDesc: "للتعرف على المنتجات",
      whichRegion: "ممتاز! من أي منطقة أنت؟", whatExplore: "رائع! ماذا تريد أن تستكشف؟",
      products: "منتجاتنا", pricing: "الأسعار", samples: "عينات", meeting: "حجز اجتماع", certs: "الشهادات",
      productLine: "منتجاتنا - بدون MSG، بدون مواد حافظة، حلال:",
      submitInquiry: "إرسال", yourName: "الاسم *", email: "البريد الإلكتروني *", company: "اسم الشركة *", phone: "الهاتف (اختياري)",
      thankYou: "شكراً! 🎉 سيتواصل معك فريقنا خلال 24 ساعة.",
      boothInfo: "📍 زوروا الجناح #TT-2026 للعينات المجانية!", startChat: "ابدأ المحادثة", whatsapp: "واتساب",
      callUs: "اتصل بنا", emailUs: "راسلنا", findBooth: "موقع الجناح", langSwitch: "English",
      freesamples: "عينات مجانية في الجناح #TT-2026!", online: "متصل في معرض دبي 2026", typeMessage: "اكتب رسالتك...",
      middleEast: "الشرق الأوسط", europe: "أوروبا", asiaPacific: "آسيا والمحيط الهادئ", americas: "الأمريكيتين", africa: "أفريقيا", other: "أخرى",
      backToMenu: "→ العودة", getQuote: "عرض سعر", requestSample: "طلب عينة", scheduleMeeting: "حجز اجتماع",
      today: "اليوم", tomorrow: "غداً", day3: "اليوم الثالث", contactArrange: "تواصل معي",
      qrTitle: "مرحباً بكم في تاو تونج", qrSubtitle: "وجبات الحبار الفاخرة من تايلاند",
      dubaiExpo: "معرض دبي 2026", boothNumber: "الجناح #TT-2026", scanConnect: "امسح أو انقر للتواصل معنا",
    }
  };

  const products: Product[] = [
    { name: 'Roller Seasoned Cuttlefish', nameAr: 'حبار متبل رولر', thai: 'ปลาหมึกบดปรุงรส', sizes: '8.5g - 15g', moq: '10 cartons', price: '$35-50/carton' },
    { name: 'Shredded Squid', nameAr: 'حبار مبشور', thai: 'ปลาหมึกเส้นปรุงรส', sizes: '11.5g - 30g', moq: '10 cartons', price: '$40-60/carton' },
    { name: 'Roast Squid', nameAr: 'حبار مشوي', thai: 'ปลาหมึกย่าง', sizes: '10g - 50g', moq: '10 cartons', price: '$38-55/carton' },
    { name: 'Baked Cuttlefish Bottle', nameAr: 'حبار مخبوز', thai: 'ปลาหมึกอบ', sizes: '48g - 50g', moq: '5 cartons', price: '$65-80/carton' },
  ];

  const customerTypes: CustomerType[] = [
    { id: 'importer', icon: Globe, label: t[lang].importer, desc: t[lang].importerDesc },
    { id: 'retailer', icon: Store, label: t[lang].retailer, desc: t[lang].retailerDesc },
    { id: 'horeca', icon: Building2, label: t[lang].horeca, desc: t[lang].horecaDesc },
    { id: 'ecommerce', icon: ShoppingBag, label: t[lang].ecommerce, desc: t[lang].ecommerceDesc },
    { id: 'visitor', icon: User, label: t[lang].visitor, desc: t[lang].visitorDesc },
  ];

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(() => { scrollToBottom(); }, [messages]);

  const startChatFlow = () => {
    setChatStarted(true); setCurrentView('chat');
    setTimeout(() => addBotMessage(t[lang].welcome, () => setTimeout(() => addBotMessage(t[lang].helpText, () => setStage('customer_type')), 800)), 500);
  };

  const addBotMessage = (text: string, callback?: () => void) => {
    setIsTyping(true);
    setTimeout(() => { setIsTyping(false); setMessages(prev => [...prev, { type: 'bot', text }]); if (callback) callback(); }, 600 + Math.random() * 400);
  };

  const addUserMessage = (text: string) => setMessages(prev => [...prev, { type: 'user', text }]);

  const handleCustomerType = (type: string) => {
    const selected = customerTypes.find(c => c.id === type);
    if (!selected) return;
    addUserMessage(selected.label);
    setUserData({ ...userData, customerType: type, customerLabel: selected.label });
    setTimeout(() => { type === 'visitor' ? addBotMessage(t[lang].boothInfo, () => setStage('main_menu')) : addBotMessage(t[lang].whichRegion, () => setStage('region')); }, 300);
  };

  const handleRegion = (region: string) => { addUserMessage(region); setUserData({ ...userData, region }); setTimeout(() => addBotMessage(t[lang].whatExplore, () => setStage('main_menu')), 300); };

  const handleMainMenu = (option: string) => {
    addUserMessage(option);
    setTimeout(() => {
      if (option === t[lang].products) addBotMessage(t[lang].productLine, () => setStage('products'));
      else if (option === t[lang].pricing) addBotMessage("📦 MOQ: 10 cartons mixed\n💰 FOB Thailand\n🚢 Export docs handled\n✈️ Air & sea freight", () => setStage('quote_ask'));
      else if (option === t[lang].samples) addBotMessage("🎁 Sample Kit: $25\n📍 FREE at booth #TT-2026\n🚚 Shipping: $15", () => setStage('quote_ask'));
      else if (option === t[lang].meeting) addBotMessage("When works best for a meeting?", () => setStage('meeting_time'));
      else if (option === t[lang].certs) addBotMessage("✅ Halal Certified\n✅ FDA Thailand\n✅ GMP Certified\n✅ HACCP\n✅ No MSG", () => setStage('main_menu'));
    }, 300);
  };

  const handleProductSelect = (product: Product) => {
    addUserMessage(lang === 'en' ? product.name : product.nameAr);
    setTimeout(() => addBotMessage(`${product.name}\n${product.thai}\n\n📏 ${product.sizes}\n📦 MOQ: ${product.moq}\n💰 ${product.price}`, () => setStage('quote_ask')), 300);
  };

  const handleContactSubmit = () => {
    if (userData.name && userData.email && userData.company) {
      addUserMessage(`${userData.name} - ${userData.company}`);
      setTimeout(() => addBotMessage(t[lang].thankYou + "\n\n" + t[lang].boothInfo, () => setStage('final')), 500);
    }
  };

  const openWhatsApp = () => { const msg = encodeURIComponent("Hi! I'm interested in Tao Tong products at Dubai Exhibition 2026."); window.open(`https://wa.me/66812345678?text=${msg}`, '_blank'); };

  const TaoTongLogo: FC<{size?: number}> = ({ size = 48 }) => (
    <svg viewBox="0 0 100 100" style={{ width: size, height: size }}>
      <rect x="5" y="5" width="90" height="75" rx="8" fill="#E31E24"/>
      <circle cx="50" cy="35" r="28" fill="white" stroke="#333" strokeWidth="2"/>
      <ellipse cx="50" cy="42" rx="18" ry="20" fill="#E31E24"/>
      <circle cx="50" cy="18" r="10" fill="#333"/>
      <line x1="42" y1="10" x2="38" y2="2" stroke="#333" strokeWidth="3" strokeLinecap="round"/>
      <line x1="58" y1="10" x2="62" y2="2" stroke="#333" strokeWidth="3" strokeLinecap="round"/>
      <line x1="50" y1="25" x2="50" y2="60" stroke="#333" strokeWidth="2"/>
      <circle cx="42" cy="35" r="4" fill="#333"/><circle cx="58" cy="35" r="4" fill="#333"/>
      <circle cx="44" cy="50" r="3" fill="#333"/><circle cx="56" cy="50" r="3" fill="#333"/>
      <text x="50" y="92" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">เต่าทอง</text>
    </svg>
  );

  if (currentView === 'qr') {
    return (
      <div className={`min-h-screen bg-gradient-to-br from-red-600 via-red-500 to-amber-500 flex flex-col ${lang === 'ar' ? 'rtl' : 'ltr'}`}>
        <div className="absolute top-4 right-4">
          <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="px-4 py-2 bg-white/20 backdrop-blur rounded-full text-white text-sm font-medium hover:bg-white/30 flex items-center gap-2">
            <Languages className="w-4 h-4" />{t[lang].langSwitch}
          </button>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-white text-center">
          <div className="mb-6"><TaoTongLogo size={120} /></div>
          <h1 className="text-3xl md:text-4xl font-black mb-2">{t[lang].qrTitle}</h1>
          <p className="text-lg md:text-xl text-white/90 mb-1">{t[lang].qrSubtitle}</p>
          <div className="flex items-center gap-2 mb-8"><MapPin className="w-5 h-5" /><span className="font-semibold">{t[lang].dubaiExpo} • {t[lang].boothNumber}</span></div>
          <div className="bg-white rounded-3xl p-6 shadow-2xl mb-8">
            <div className="w-48 h-48 bg-gray-100 rounded-2xl flex items-center justify-center relative overflow-hidden">
              <div className="absolute inset-4 grid grid-cols-7 gap-1">
                {Array(49).fill(0).map((_, i) => (<div key={i} className={`rounded-sm ${[0,1,2,4,5,6,7,13,14,20,21,27,28,34,35,41,42,43,44,46,47,48,8,9,10,12,15,16,17,19,22,24,25,29,31,32,33,36,38,39,40].includes(i) ? 'bg-gray-900' : 'bg-white'}`} />))}
              </div>
              <div className="absolute inset-0 flex items-center justify-center"><div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-lg"><TaoTongLogo size={40} /></div></div>
            </div>
            <p className="text-gray-600 text-sm font-medium mt-4">{t[lang].scanConnect}</p>
          </div>
          <div className="w-full max-w-sm space-y-3">
            <button onClick={startChatFlow} className="w-full py-4 bg-white text-red-600 rounded-2xl font-bold text-lg hover:shadow-xl flex items-center justify-center gap-3"><MessageCircle className="w-6 h-6" />{t[lang].startChat}</button>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={openWhatsApp} className="py-3 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 flex items-center justify-center gap-2"><Phone className="w-5 h-5" />{t[lang].whatsapp}</button>
              <button onClick={() => window.location.href = 'tel:+66812345678'} className="py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 flex items-center justify-center gap-2"><Phone className="w-5 h-5" />{t[lang].callUs}</button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button onClick={() => window.location.href = 'mailto:sales@sunyangfood.com'} className="py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 flex items-center justify-center gap-2"><Mail className="w-5 h-5" />{t[lang].emailUs}</button>
              <button onClick={() => alert('Hall 3, Row C\nBooth #TT-2026\nDubai World Trade Centre')} className="py-3 bg-white/20 text-white rounded-xl font-semibold hover:bg-white/30 flex items-center justify-center gap-2"><MapPin className="w-5 h-5" />{t[lang].findBooth}</button>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-4 mt-8">{['Halal ✓', 'No MSG ✓', 'FDA ✓'].map((badge, i) => (<span key={i} className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">{badge}</span>))}</div>
        </div>
        <div className="text-center py-4 text-white/70 text-sm">Sun Yang Food Co., Ltd. • Thailand 🇹🇭</div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col h-screen bg-gray-100 ${lang === 'ar' ? 'rtl' : 'ltr'}`}>
      {showPromo && (<div className="bg-gradient-to-r from-red-600 to-red-500 text-white px-4 py-3 flex items-center justify-between"><div className="flex items-center gap-2"><Sparkles className="w-5 h-5" /><span className="text-sm font-medium">{t[lang].freesamples}</span></div><button onClick={() => setShowPromo(false)} className="p-1 hover:bg-white/20 rounded"><X className="w-4 h-4" /></button></div>)}
      <div className="bg-white border-b px-4 py-3 flex items-center gap-3 shadow-sm">
        <button onClick={() => setCurrentView('qr')} className="p-2 hover:bg-gray-100 rounded-full"><ArrowLeft className="w-5 h-5 text-gray-600" /></button>
        <TaoTongLogo size={48} />
        <div className="flex-1"><h1 className="font-bold text-gray-800">Tao Tong Assistant</h1><p className="text-xs text-green-600 flex items-center gap-1"><span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>{t[lang].online}</p></div>
        <button onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} className="px-3 py-1.5 bg-gray-100 rounded-full text-xs font-medium hover:bg-gray-200">{t[lang].langSwitch}</button>
        <button onClick={openWhatsApp} className="p-2 bg-green-500 rounded-full text-white hover:bg-green-600"><Phone className="w-5 h-5" /></button>
      </div>
      <div className="flex-1 overflow-y-auto bg-gradient-to-b from-red-50 to-white">
        <div className="max-w-2xl mx-auto p-4 space-y-4">
          {messages.map((msg, i) => (<div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-xs md:max-w-sm rounded-2xl px-4 py-3 ${msg.type === 'user' ? 'bg-gradient-to-r from-red-600 to-red-500 text-white rounded-br-md' : 'bg-white shadow-md text-gray-800 rounded-bl-md border'}`}><p className="text-sm whitespace-pre-line">{msg.text}</p></div></div>))}
          {isTyping && (<div className="flex justify-start"><div className="bg-white shadow-md rounded-2xl px-4 py-3 border"><div className="flex gap-1"><span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span><span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span><span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span></div></div></div>)}
          <div ref={messagesEndRef} />
        </div>
        <div className="max-w-2xl mx-auto">
          {!isTyping && stage === 'customer_type' && (<div className="grid grid-cols-1 gap-2 p-4"><p className="text-xs text-gray-500 mb-2 font-medium">{t[lang].iAmA}</p>{customerTypes.map((type) => (<button key={type.id} onClick={() => handleCustomerType(type.id)} className="flex items-center gap-3 p-3 bg-white border rounded-xl hover:border-red-400 hover:bg-red-50 text-left group"><div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center group-hover:bg-red-200"><type.icon className="w-5 h-5 text-red-600" /></div><div className="flex-1"><div className="font-semibold text-gray-800 text-sm">{type.label}</div><div className="text-xs text-gray-500">{type.desc}</div></div><ChevronRight className="w-4 h-4 text-gray-400" /></button>))}</div>)}
          {!isTyping && stage === 'region' && (<div className="flex flex-wrap gap-2 p-4">{[t[lang].middleEast, t[lang].europe, t[lang].asiaPacific, t[lang].americas, t[lang].africa, t[lang].other].map((region, i) => (<button key={i} onClick={() => handleRegion(region)} className="px-4 py-2 bg-white border rounded-full text-sm font-medium text-gray-700 hover:border-red-400 hover:bg-red-50">{region}</button>))}</div>)}
          {!isTyping && stage === 'main_menu' && (<div className="grid grid-cols-2 gap-2 p-4">{[{ label: t[lang].products, icon: Package },{ label: t[lang].pricing, icon: FileText },{ label: t[lang].samples, icon: Star },{ label: t[lang].meeting, icon: Calendar },{ label: t[lang].certs, icon: Award }].map((item, i) => (<button key={i} onClick={() => handleMainMenu(item.label)} className="flex flex-col items-center gap-2 p-4 bg-white border rounded-xl hover:border-red-400 hover:bg-red-50"><item.icon className="w-6 h-6 text-red-600" /><span className="text-xs font-semibold text-gray-700">{item.label}</span></button>))}</div>)}
          {!isTyping && stage === 'products' && (<div className="grid grid-cols-1 gap-2 p-4">{products.map((product, i) => (<button key={i} onClick={() => handleProductSelect(product)} className="flex items-center gap-3 p-3 bg-white border rounded-xl hover:border-red-400 hover:bg-red-50 text-left"><div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center text-2xl">🦑</div><div className="flex-1"><div className="font-semibold text-gray-800 text-sm">{lang === 'en' ? product.name : product.nameAr}</div><div className="text-xs text-red-600">{product.thai}</div></div><ChevronRight className="w-4 h-4 text-gray-400" /></button>))}<button onClick={() => setStage('main_menu')} className="text-sm text-red-600 font-medium mt-2 hover:underline">{t[lang].backToMenu}</button></div>)}
          {!isTyping && (stage === 'quote_ask' || stage === 'meeting_time') && (<div className="flex flex-wrap gap-2 p-4">{(stage === 'meeting_time' ? [t[lang].today, t[lang].tomorrow, t[lang].day3, t[lang].contactArrange] : [t[lang].getQuote, t[lang].requestSample, t[lang].scheduleMeeting]).map((reply, i) => (<button key={i} onClick={() => { addUserMessage(reply); setUserData({ ...userData, action: reply }); setTimeout(() => addBotMessage(t[lang].yourName + "?", () => setStage('contact_form')), 300); }} className="px-4 py-2 bg-white border rounded-full text-sm font-medium text-gray-700 hover:border-red-400 hover:bg-red-50">{reply}</button>))}</div>)}
          {!isTyping && stage === 'contact_form' && (<div className="p-4 space-y-3"><input type="text" placeholder={t[lang].yourName} value={userData.name || ''} onChange={(e) => setUserData({ ...userData, name: e.target.value })} className="w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:border-red-400 text-sm" /><input type="email" placeholder={t[lang].email} value={userData.email || ''} onChange={(e) => setUserData({ ...userData, email: e.target.value })} className="w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:border-red-400 text-sm" /><input type="text" placeholder={t[lang].company} value={userData.company || ''} onChange={(e) => setUserData({ ...userData, company: e.target.value })} className="w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:border-red-400 text-sm" /><input type="tel" placeholder={t[lang].phone} value={userData.phone || ''} onChange={(e) => setUserData({ ...userData, phone: e.target.value })} className="w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:border-red-400 text-sm" /><button onClick={handleContactSubmit} disabled={!userData.name || !userData.email || !userData.company} className="w-full py-3 bg-gradient-to-r from-red-600 to-red-500 text-white font-bold rounded-lg hover:shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"><Send className="w-4 h-4" />{t[lang].submitInquiry}</button></div>)}
          {!isTyping && stage === 'final' && (<div className="flex flex-wrap gap-2 p-4"><button onClick={() => setStage('products')} className="px-4 py-2 bg-white border rounded-full text-sm font-medium text-gray-700 hover:border-red-400 hover:bg-red-50">{t[lang].products}</button><button onClick={openWhatsApp} className="px-4 py-2 bg-green-500 text-white rounded-full text-sm font-medium hover:bg-green-600 flex items-center gap-2"><Phone className="w-4 h-4" />WhatsApp</button></div>)}
        </div>
      </div>
      <div className="bg-white border-t px-4 py-3">
        <div className="max-w-2xl mx-auto flex gap-2">
          <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => { if (e.key === 'Enter' && input.trim()) { addUserMessage(input); setInput(''); setTimeout(() => addBotMessage(t[lang].whatExplore, () => setStage('main_menu')), 500); } }} placeholder={t[lang].typeMessage} className="flex-1 px-4 py-2.5 border rounded-full focus:outline-none focus:border-red-400 text-sm" />
          <button onClick={() => { if (input.trim()) { addUserMessage(input); setInput(''); setTimeout(() => addBotMessage(t[lang].whatExplore, () => setStage('main_menu')), 500); } }} className="w-10 h-10 bg-gradient-to-r from-red-600 to-red-500 rounded-full flex items-center justify-center text-white hover:shadow-lg"><Send className="w-5 h-5" /></button>
        </div>
        <p className="text-center text-xs text-gray-400 mt-2">🐞 Tao Tong • Booth #TT-2026 • Dubai 2026</p>
      </div>
    </div>
  );
}
