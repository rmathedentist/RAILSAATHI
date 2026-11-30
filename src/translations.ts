export type Lang = 'en' | 'ml' | 'hi' | 'ta';

export const LANGS: { code: Lang; label: string; native: string }[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
];

export type Dict = {
  appName: string;
  appTagline: string;
  // Scanner
  scannerTitle: string;
  scannerSubtitle: string;
  loadSample: string;
  clear: string;
  pnr: string;
  trainNumber: string;
  trainName: string;
  coach: string;
  berth: string;
  boarding: string;
  destination: string;
  getGuide: string;
  updateGuide: string;
  // Guide
  guideTitle: string;
  guideSubtitle: string;
  stepPlatform: string;
  stepPlatformDesc: string;
  stepCoach: string;
  stepCoachDesc: string;
  stepBoarding: string;
  stepBoardingDesc: string;
  platform: string;
  platformNum: string;
  coachPosition: string;
  trainMap: string;
  legendYourCoach: string;
  legendOtherCoach: string;
  legendEngine: string;
  footbridge: string;
  nearFront: string;
  nearMiddle: string;
  nearRear: string;
  coachHint: string;
  checklistTitle: string;
  checklistSubtitle: string;
  checklistItem1: string;
  checklistItem2: string;
  checklistItem3: string;
  checklistItem4: string;
  checklistItem5: string;
  checklistProgress: string;
  // Alarm
  alarmTitle: string;
  alarmSubtitle: string;
  wakeToggle: string;
  wakeOn: string;
  wakeOff: string;
  triggerIn: string;
  minsBefore: string;
  kmBefore: string;
  testAlarm: string;
  alarmBanner: string;
  alarmBannerSub: string;
  dismiss: string;
  arrived: string;
  // misc
  poweredBy: string;
  enterTrain: string;
  enterCoach: string;
  enterStation: string;
};

export const TRANSLATIONS: Record<Lang, Dict> = {
  en: {
    appName: 'RailSaathi',
    appTagline: 'Smart Indian Railways Boarding & Station Assistant',
    scannerTitle: 'Ticket Scanner',
    scannerSubtitle: 'Load a sample ticket or enter your journey details to get started.',
    loadSample: 'Load Sample Ticket',
    clear: 'Clear',
    pnr: 'PNR Number',
    trainNumber: 'Train Number',
    trainName: 'Train Name',
    coach: 'Coach',
    berth: 'Berth',
    boarding: 'Boarding Station',
    destination: 'Destination',
    getGuide: 'Show My Platform Guide',
    updateGuide: 'Update Guide',
    guideTitle: 'Platform & Coach Guide',
    guideSubtitle: 'Follow these steps to reach your coach with ease.',
    stepPlatform: 'Go to Platform',
    stepPlatformDesc: 'Proceed to the platform shown below using the nearest foot overbridge.',
    stepCoach: 'Find Your Coach',
    stepCoachDesc: 'Your coach stops at the marked position. Walk along the platform to reach it.',
    stepBoarding: 'Board the Train',
    stepBoardingDesc: 'Confirm your coach number, board safely, and settle into your berth.',
    platform: 'Platform',
    platformNum: 'Platform 2',
    coachPosition: 'Coach Position',
    trainMap: 'Train Coach Map',
    legendYourCoach: 'Your Coach',
    legendOtherCoach: 'Other Coach',
    legendEngine: 'Engine',
    footbridge: 'Foot Overbridge',
    nearFront: 'Near front of train',
    nearMiddle: 'Middle of train',
    nearRear: 'Near rear of train',
    coachHint: 'Walk towards the middle of the platform from the foot overbridge.',
    checklistTitle: 'Check-in at Platform',
    checklistSubtitle: 'A handy checklist for elderly passengers and families.',
    checklistItem1: 'Reached the correct platform',
    checklistItem2: 'Confirmed coach number on the train',
    checklistItem3: 'Carried water bottle & essentials',
    checklistItem4: 'Helped elderly / children to board',
    checklistItem5: 'Kept luggage tags & tickets ready',
    checklistProgress: 'steps done',
    alarmTitle: 'Pre-Arrival Station Alarm',
    alarmSubtitle: 'Get a gentle reminder before you reach your destination.',
    wakeToggle: 'Wake Me Before Destination',
    wakeOn: 'Alarm is ON',
    wakeOff: 'Alarm is OFF',
    triggerIn: 'Triggers',
    minsBefore: '15 mins before',
    kmBefore: '10 km before',
    testAlarm: 'Test Alarm Sound & Alert',
    alarmBanner: 'Approaching Your Destination!',
    alarmBannerSub: 'Please collect your belongings and move towards the exit.',
    dismiss: 'Dismiss',
    arrived: 'Ernakulam Jn',
    poweredBy: 'Built for Indian Railways passengers',
    enterTrain: 'e.g. 12617',
    enterCoach: 'e.g. B3',
    enterStation: 'e.g. Shoranur Jn',
  },
  ml: {
    appName: 'റെയിൽസാഥി',
    appTagline: 'ഇന്ത്യൻ റെയിൽവേ ബോർഡിംഗ് & സ്റ്റേഷൻ അസിസ്റ്റന്റ്',
    scannerTitle: 'ടിക്കറ്റ് സ്കാനർ',
    scannerSubtitle: 'ഒരു സാമ്പിൾ ടിക്കറ്റ് ലോഡുചെയ്യുക അല്ലെങ്കിൽ നിങ്ങളുടെ യാത്രാവിവരങ്ങൾ നൽകുക.',
    loadSample: 'സാമ്പിൾ ടിക്കറ്റ് ലോഡുചെയ്യുക',
    clear: 'മായ്ക്കുക',
    pnr: 'PNR നമ്പർ',
    trainNumber: 'ട്രെയിൻ നമ്പർ',
    trainName: 'ട്രെയിൻ പേര്',
    coach: 'കോച്ച്',
    berth: 'ബെർത്ത്',
    boarding: 'ബോർഡിംഗ് സ്റ്റേഷൻ',
    destination: 'ലക്ഷ്യസ്ഥാനം',
    getGuide: 'എന്റെ പ്ലാറ്റ്ഫോം ഗൈഡ് കാണിക്കുക',
    updateGuide: 'ഗൈഡ് അപ്ഡേറ്റുചെയ്യുക',
    guideTitle: 'പ്ലാറ്റ്ഫോം & കോച്ച് ഗൈഡ്',
    guideSubtitle: 'എളുപ്പത്തിൽ നിങ്ങളുടെ കോച്ചിൽ എത്താൻ ഈ ഘട്ടങ്ങൾ പിന്തുടരുക.',
    stepPlatform: 'പ്ലാറ്റ്ഫോമിലേക്ക് പോകുക',
    stepPlatformDesc: 'ഏറ്റവും അടുത്തുള്ള ഫുട്ട് ഓവർബ്രിഡ്ജ് ഉപയോഗിച്ച് താഴെ കാണിച്ചിരിക്കുന്ന പ്ലാറ്റ്ഫോമിലേക്ക് പോകുക.',
    stepCoach: 'നിങ്ങളുടെ കോച്ച് കണ്ടെത്തുക',
    stepCoachDesc: 'നിങ്ങളുടെ കോച്ച് അടയാളപ്പെടുത്തിയ സ്ഥാനത്ത് നിൽക്കുന്നു. പ്ലാറ്റ്ഫോമിലൂടെ നടന്ന് എത്തുക.',
    stepBoarding: 'ട്രെയിനിൽ കയറുക',
    stepBoardingDesc: 'കോച്ച് നമ്പർ ഉറപ്പാക്കി, സുരക്ഷിതമായി കയറി ബെർത്തിൽ ഇരിക്കുക.',
    platform: 'പ്ലാറ്റ്ഫോം',
    platformNum: 'പ്ലാറ്റ്ഫോം 2',
    coachPosition: 'കോച്ച് സ്ഥാനം',
    trainMap: 'ട്രെയിൻ കോച്ച് മാപ്പ്',
    legendYourCoach: 'നിങ്ങളുടെ കോച്ച്',
    legendOtherCoach: 'മറ്റ് കോച്ച്',
    legendEngine: 'എഞ്ചിൻ',
    footbridge: 'ഫുട്ട് ഓവർബ്രിഡ്ജ്',
    nearFront: 'ട്രെയിനിന്റെ മുൻഭാഗത്ത്',
    nearMiddle: 'ട്രെയിനിന്റെ മധ്യഭാഗത്ത്',
    nearRear: 'ട്രെയിനിന്റെ പിൻഭാഗത്ത്',
    coachHint: 'ഫുട്ട് ഓവർബ്രിഡ്ജിൽ നിന്ന് പ്ലാറ്റ്ഫോമിന്റെ മധ്യഭാഗത്തേക്ക് നടക്കുക.',
    checklistTitle: 'പ്ലാറ്റ്ഫോമിൽ ചെക്ക്-ഇൻ',
    checklistSubtitle: 'പ്രായമായവർക്കും കുടുംബങ്ങൾക്കും വേണ്ട ചെക്ക്ലിസ്റ്റ്.',
    checklistItem1: 'ശരിയായ പ്ലാറ്റ്ഫോമിൽ എത്തി',
    checklistItem2: 'ട്രെയിനിൽ കോച്ച് നമ്പർ ഉറപ്പാക്കി',
    checklistItem3: 'വെള്ളം & ആവശ്യവസ്തുക്കൾ കരുതി',
    checklistItem4: 'പ്രായമായവർക്ക് / കുട്ടികൾക്ക് ബോർഡ് ചെയ്യാൻ സഹായിച്ചു',
    checklistItem5: 'ലഗേജ് ടാഗുകൾ & ടിക്കറ്റുകൾ തയ്യാറാക്കി',
    checklistProgress: 'ഘട്ടങ്ങൾ പൂർത്തിയായി',
    alarmTitle: 'ലക്ഷ്യസ്ഥാനത്തിന് മുമ്പുള്ള അലാറം',
    alarmSubtitle: 'ലക്ഷ്യസ്ഥാനത്ത് എത്തുന്നതിന് മുമ്പ് ഒരു ഓർമ്മപ്പെടുത്തൽ നേടുക.',
    wakeToggle: 'ലക്ഷ്യസ്ഥാനത്തിന് മുമ്പ് എന്നെ ഉണർത്തുക',
    wakeOn: 'അലാറം ഓൺ ആണ്',
    wakeOff: 'അലാറം ഓഫ് ആണ്',
    triggerIn: 'പ്രവർത്തനമാകുന്നത്',
    minsBefore: '15 മിനിറ്റ് മുമ്പ്',
    kmBefore: '10 കി.മീ മുമ്പ്',
    testAlarm: 'അലാറം ടെസ്റ്റ് ചെയ്യുക',
    alarmBanner: 'ലക്ഷ്യസ്ഥാനം സമീപിക്കുന്നു!',
    alarmBannerSub: 'സാധനങ്ങൾ ശേഖരിച്ച് എക്സിറ്റിലേക്ക് നീങ്ങുക.',
    dismiss: 'ഒഴിവാക്കുക',
    arrived: 'എർണാകുളം ജംഗ്ഷൻ',
    poweredBy: 'ഇന്ത്യൻ റെയിൽവേ യാത്രികർക്കായി',
    enterTrain: 'ഉദാ. 12617',
    enterCoach: 'ഉദാ. B3',
    enterStation: 'ഉദാ. ഷൊർണൂർ ജംഗ്ഷൻ',
  },
  hi: {
    appName: 'रेलसाथी',
    appTagline: 'स्मार्ट इंडियन रेलवे बोर्डिंग और स्टेशन सहायक',
    scannerTitle: 'टिकट स्कैनर',
    scannerSubtitle: 'एक सैंपल टिकट लोड करें या अपनी यात्रा की जानकारी दर्ज करें।',
    loadSample: 'सैंपल टिकट लोड करें',
    clear: 'साफ़ करें',
    pnr: 'PNR नंबर',
    trainNumber: 'ट्रेन नंबर',
    trainName: 'ट्रेन का नाम',
    coach: 'कोच',
    berth: 'बर्थ',
    boarding: 'बोर्डिंग स्टेशन',
    destination: 'गंतव्य',
    getGuide: 'मेरा प्लेटफ़ॉर्म गाइड दिखाएँ',
    updateGuide: 'गाइड अपडेट करें',
    guideTitle: 'प्लेटफ़ॉर्म और कोच गाइड',
    guideSubtitle: 'आसानी से अपने कोच तक पहुँचने के लिए इन चरणों का पालन करें।',
    stepPlatform: 'प्लेटफ़ॉर्म पर जाएँ',
    stepPlatformDesc: 'नज़दीकी फुट ओवरब्रिज का उपयोग करके नीचे दिखाए गए प्लेटफ़ॉर्म पर जाएँ।',
    stepCoach: 'अपना कोच ढूँढें',
    stepCoachDesc: 'आपका कोच चिह्नित स्थान पर रुकता है। प्लेटफ़ॉर्म पर चलकर वहाँ पहुँचें।',
    stepBoarding: 'ट्रेन में चढ़ें',
    stepBoardingDesc: 'कोच नंबर की पुष्टि करें, सुरक्षित रूप से चढ़ें, और अपनी बर्थ पर बैठें।',
    platform: 'प्लेटफ़ॉर्म',
    platformNum: 'प्लेटफ़ॉर्म 2',
    coachPosition: 'कोच की स्थिति',
    trainMap: 'ट्रेन कोच मानचित्र',
    legendYourCoach: 'आपका कोच',
    legendOtherCoach: 'अन्य कोच',
    legendEngine: 'इंजन',
    footbridge: 'फुट ओवरब्रिज',
    nearFront: 'ट्रेन के सामने',
    nearMiddle: 'ट्रेन के मध्य में',
    nearRear: 'ट्रेन के पीछे',
    coachHint: 'फुट ओवरब्रिज से प्लेटफ़ॉर्म के मध्य भाग की ओर चलें।',
    checklistTitle: 'प्लेटफ़ॉर्म पर चेक-इन',
    checklistSubtitle: 'बुज़ुर्ग यात्रियों और परिवारों के लिए एक आसान चेकलिस्ट।',
    checklistItem1: 'सही प्लेटफ़ॉर्म पर पहुँच गए',
    checklistItem2: 'ट्रेन पर कोच नंबर की पुष्टि की',
    checklistItem3: 'पानी की बोतल और ज़रूरी चीज़ें लीं',
    checklistItem4: 'बुज़ुर्ग / बच्चों को चढ़ने में मदद की',
    checklistItem5: 'सामान टैग और टिकट तैयार रखे',
    checklistProgress: 'चरण पूर्ण',
    alarmTitle: 'गंतव्य से पहले स्टेशन अलार्म',
    alarmSubtitle: 'गंतव्य पर पहुँचने से पहले एक सुखद अनुस्मारक प्राप्त करें।',
    wakeToggle: 'गंतव्य से पहले मुझे जगाएँ',
    wakeOn: 'अलार्म चालू है',
    wakeOff: 'अलार्म बंद है',
    triggerIn: 'ट्रिगर',
    minsBefore: '15 मिनट पहले',
    kmBefore: '10 किमी पहले',
    testAlarm: 'अलार्म टेस्ट करें',
    alarmBanner: 'गंतव्य समीप आ रहा है!',
    alarmBannerSub: 'कृपया अपना सामान उठाएँ और निकास की ओर बढ़ें।',
    dismiss: 'बंद करें',
    arrived: 'एर्नाकुलम जंक्शन',
    poweredBy: 'भारतीय रेल यात्रियों के लिए बनाया गया',
    enterTrain: 'जैसे 12617',
    enterCoach: 'जैसे B3',
    enterStation: 'जैसे शोरनूर जंक्शन',
  },
  ta: {
    appName: 'ரெயில்சாதி',
    appTagline: 'ஸ்மார்ட் இந்திய ரயில்வே போர்டிங் & ஸ்டேஷன் உதவியாளர்',
    scannerTitle: 'டிக்கெட் ஸ்கேனர்',
    scannerSubtitle: 'ஒரு மாதிரி டிக்கெட்டை ஏற்றவும் அல்லது உங்கள் பயண விவரங்களை உள்ளிடவும்.',
    loadSample: 'மாதிரி டிக்கெட்டை ஏற்றவும்',
    clear: 'அழி',
    pnr: 'PNR எண்',
    trainNumber: 'ரயில் எண்',
    trainName: 'ரயில் பெயர்',
    coach: 'கோச்',
    berth: 'பெர்த்',
    boarding: 'போர்டிங் ஸ்டேஷன்',
    destination: 'சேருமிடம்',
    getGuide: 'எனது பிளாட்ஃபார்ம் வழிகாட்டியைக் காட்டு',
    updateGuide: 'வழிகாட்டியை புதுப்பிக்கவும்',
    guideTitle: 'பிளாட்ஃபார்ம் & கோச் வழிகாட்டி',
    guideSubtitle: 'எளிதாக உங்கள் கோசை அடைய இந்தப் படிகளைப் பின்பற்றவும்.',
    stepPlatform: 'பிளாட்ஃபார்முக்குச் செல்லவும்',
    stepPlatformDesc: 'அருகிலுள்ள ஃபுட் ஓவர்பிரிட்ஜ் வழியாக கீழே காட்டப்பட்ட பிளாட்ஃபார்முக்குச் செல்லவும்.',
    stepCoach: 'உங்கள் கோசைக் கண்டுபிடிக்கவும்',
    stepCoachDesc: 'உங்கள் கோச் குறிக்கப்பட்ட இடத்தில் நிற்கும். பிளாட்ஃபார்மில் நடந்து அங்கு செல்லவும்.',
    stepBoarding: 'ரயிலில் ஏறவும்',
    stepBoardingDesc: 'கோச் எண்ணை உறுதிப்படுத்தி, பாதுகாப்பாக ஏறி, உங்கள் பெர்த்தில் அமரவும்.',
    platform: 'பிளாட்ஃபார்ம்',
    platformNum: 'பிளாட்ஃபார்ம் 2',
    coachPosition: 'கோச் நிலை',
    trainMap: 'ரயில் கோச் வரைபடம்',
    legendYourCoach: 'உங்கள் கோச்',
    legendOtherCoach: 'மற்ற கோச்',
    legendEngine: 'எஞ்சின்',
    footbridge: 'ஃபுட் ஓவர்பிரிட்ஜ்',
    nearFront: 'ரயிலின் முன்பக்கம்',
    nearMiddle: 'ரயிலின் நடுவில்',
    nearRear: 'ரயிலின் பின்பக்கம்',
    coachHint: 'ஃபுட் ஓவர்பிரிட்ஜிலிருந்து பிளாட்ஃபார்மின் நடுப்பகுதிக்கு நடக்கவும்.',
    checklistTitle: 'பிளாட்ஃபார்மில் செக்-இன்',
    checklistSubtitle: 'முதியவர்கள் மற்றும் குடும்பங்களுக்கான செக்லிஸ்ட்.',
    checklistItem1: 'சரியான பிளாட்ஃபார்மை அடைந்தேன்',
    checklistItem2: 'ரயிலில் கோச் எண்ணை உறுதிப்படுத்தினேன்',
    checklistItem3: 'தண்ணீர் & அவசியப் பொருட்களை எடுத்துக்கொண்டேன்',
    checklistItem4: 'முதியவர்கள் / குழந்தைகளுக்கு ஏற உதவினேன்',
    checklistItem5: 'சாமான் டேக் & டிக்கெட்டுகளை தயார் வைத்தேன்',
    checklistProgress: 'படிகள் முடிந்தது',
    alarmTitle: 'சேருமிடத்திற்கு முன் ஸ்டேஷன் அலாரம்',
    alarmSubtitle: 'சேருமிடம் அடைவதற்கு முன் ஒரு மென்மையான நினைவூட்டல் பெறுங்கள்.',
    wakeToggle: 'சேருமிடத்திற்கு முன் என்னை எழுப்பு',
    wakeOn: 'அலாரம் ஆன்',
    wakeOff: 'அலாரம் ஆஃப்',
    triggerIn: 'இயங்கும்',
    minsBefore: '15 நிமிடம் முன்பு',
    kmBefore: '10 கிமீ முன்பு',
    testAlarm: 'அலாரம் டெஸ்ட் செய்யவும்',
    alarmBanner: 'சேருமிடம் அருகில் வருகிறது!',
    alarmBannerSub: 'உங்கள் பொருட்களை எடுத்துக்கொண்டு வெளியேற்றத்திற்கு நகருங்கள்.',
    dismiss: 'நிராகரிக்கவும்',
    arrived: 'எர்ணாகுளம் சந்திப்பு',
    poweredBy: 'இந்திய ரயில்வே பயணிகளுக்காக',
    enterTrain: 'உதா. 12617',
    enterCoach: 'உதா. B3',
    enterStation: 'உதா. ஷொர்ணூர் சந்திப்பு',
  },
};
