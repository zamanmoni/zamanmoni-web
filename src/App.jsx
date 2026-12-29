import React, { useEffect, useState } from 'react';
import { Sun, Moon, Globe, Play, Sparkles, Smartphone, ShieldCheck, TrendingUp, Video, Code2, ExternalLink, Mail, Send, CheckCircle2, ArrowUpRight, ArrowLeft, Menu, X, Youtube, Instagram, Facebook, Layers, Cpu, UserCheck, Share2, ChevronDown } from 'lucide-react';

const WEB3FORMS_ACCESS_KEY = '18ee8bd0-4637-4da0-a787-d633dd11bdd7';

const ANDROID_REEL = {
  reelUrl: 'https://www.facebook.com/reel/2236799130192404',
  embedUrl: 'https://www.facebook.com/plugins/video.php?href=' + encodeURIComponent('https://www.facebook.com/reel/2236799130192404') + '&show_text=false&autoplay=false',
  youtubeUrl: 'https://www.youtube.com/@moniruzzaman.ru',
  title: {
    en: 'Phone Slow? Speed Up Android in Just 30 Seconds | Android Speed Up Tips Bangla',
    bn: 'ফোন স্লো? মাত্র ৩০ সেকেন্ডে Android দ্রুত করুন | Android Speed Up Tips Bangla'
  }
};

const DATA = {
  en: {
    nav: ['About', 'Expertise', 'Content', 'Tools', 'Connect'],
    badge: 'Digital Creator • Tech & AI Educator • App Developer',
    greeting: "Hi, I'm",
    name: 'Md Maniruzzaman',
    tagline: 'Educating Through Tech & AI, and Crafting Useful Mobile & Web Apps.',
    desc: 'Helping thousands navigate smartphone optimization, emerging AI workflows, social media growth, and privacy-first mobile & web apps.',
    cta1: 'Explore Latest Videos',
    cta2: 'Work With Me',
    stats: [['4+', 'Core Niches'], ['150+', 'Tech & AI Guides'], ['Growing', 'Community Reach']],
    aboutTag: 'THE CREATOR BEHIND THE SCREEN',
    aboutTitle: 'Bridging Complex Technology with Everyday Simplicity',
    aboutP1: 'From uncovering hidden Android & iOS productivity tricks to breaking down the newest AI tools, my mission is to make modern technology accessible for everyone.',
    aboutP2: 'Beyond screens and algorithms, I share real moments from daily life, storytelling, and creative experiments across YouTube and Facebook.',
    highlights: [
      ['Practical Tutorials', 'Zero fluff—step-by-step actionable tech & mobile tips.'],
      ['AI-First Mindset', 'Curating safe, high-impact AI tools for creators & professionals.'],
      ['Authentic Storytelling', 'Relatable daily vlogs and real-world digital experiences.']
    ],
    nicheTag: 'CONTENT PILLARS',
    nicheTitle: 'What I Create & Share',
    nicheSub: 'Focused on high-value digital education and engaging visual storytelling.',
    niches: [
      ['tech', 'Tech & Mobile Mastery', 'Deep-dive Android & iOS settings, battery & speed optimization, privacy protection, and hidden smartphone features.', 'Tutorials'],
      ['ai', 'AI Tools & Future Tech', 'Hands-on reviews of generative AI apps, smart prompts, voice/video AI workflows, and digital safety.', 'AI Workflows'],
      ['social', 'Social Media & Creator Growth', 'Actionable strategies for Facebook & YouTube creators—reach optimization and monetization.', 'Creator Economy'],
      ['lifestyle', 'Daily Vlogs & Lifestyle', 'Behind-the-scenes creator life, family moments, travel snippets, and honest reflections from Bangladesh.', 'Vlogs & Stories'],
      ['development', 'Android & Web App Development', 'Building privacy-first Android apps in Kotlin & Jetpack Compose alongside fast, responsive React web applications.', 'App & Web Dev']
    ],
    vidTag: 'FEATURED SHOWCASE',
    vidTitle: 'Popular Content & Playlists',
    vidSub: 'Filter by topic to explore tutorials, AI breakdowns, and vlogs.',
    tabs: [['all', 'All'], ['tech', 'Tech Tips'], ['ai', 'AI Guides'], ['social', 'Social Growth'], ['lifestyle', 'Lifestyle']],
    watch: 'Watch on Channel',
    videos: [
      {
        id: 'android-speed-reel',
        cat: 'tech',
        plat: 'YouTube & FB',
        dur: '08:45',
        title: ANDROID_REEL.title.en,
        view: 'Featured Guide',
        grad: 'from-blue-600 to-cyan-500',
        url: ANDROID_REEL.youtubeUrl,
        embedUrl: ANDROID_REEL.embedUrl
      },
      {
        id: 'ai-tools-2026',
        cat: 'ai',
        plat: 'YouTube',
        dur: '11:20',
        title: 'Top Free AI Tools in 2026 That Save Hours of Daily Work on Your Phone',
        view: 'Trending AI',
        grad: 'from-violet-600 to-fuchsia-500'
      },
      {
        id: 'organic-reach',
        cat: 'social',
        plat: 'FB Reels & YT',
        dur: '06:15',
        title: 'How to Fix Low Reach & Grow Your Page Organically Without Boosting',
        view: 'Creator Strategy',
        grad: 'from-emerald-600 to-teal-500'
      },
      {
        id: 'day-in-life',
        cat: 'lifestyle',
        plat: 'YouTube Vlog',
        dur: '14:10',
        title: 'A Day in My Life: Filming Setup, Family Time & Behind the Scenes',
        view: 'Personal Vlog',
        grad: 'from-amber-500 to-orange-600'
      },
      {
        id: 'battery-backup',
        cat: 'tech',
        plat: 'Short Tutorial',
        dur: '03:30',
        title: 'Stop Background Data Drain & Double Your Smartphone Battery Backup',
        view: 'Quick Fix',
        grad: 'from-sky-600 to-indigo-500'
      },
      {
        id: 'ai-safety',
        cat: 'ai',
        plat: 'YouTube',
        dur: '09:50',
        title: 'How to Spot AI-Generated Media & Keep Your Personal Data Safe Online',
        view: 'AI Safety',
        grad: 'from-rose-600 to-pink-500'
      }
    ],
    toolTag: 'CREATOR TOOLKIT',
    toolTitle: 'Recommended Gear & AI Stack',
    tools: [
      ['Artificial Intelligence', 'AI Content & Prompt Studio', 'Used for script ideation, bilingual translation, and smart workflow automation.'],
      ['Video Production', 'Mobile Video Editing Suite', 'Fast timeline editing, color grading, and dynamic Bangla/English captions on mobile.'],
      ['Digital Safety', 'Privacy & Security Checklist', 'Two-factor authentication, metadata cleaner, and permission audit tools for creators.']
    ],
    socTag: 'JOIN THE COMMUNITY',
    socTitle: 'Follow Across Social Platforms',
    socials: [
      ['Facebook', 'Md Maniruzzaman', 'Daily tech reels, social media tips, and community posts.', 'https://www.facebook.com/share/1CZ5ZPiLYm/', 'Follow on Facebook', 'Primary Hub'],
      ['Instagram', '@mzaman.moni', 'Behind-the-scenes stories, lifestyle snapshots, and quick reels.', 'https://www.instagram.com/mzaman.moni', 'Follow on Instagram', 'Lifestyle & Reels'],
      ['YouTube', '@moniruzzaman.ru', 'In-depth tutorials, AI guides, and full-length vlogs.', 'https://www.youtube.com/@moniruzzaman.ru', 'Subscribe on YouTube', 'Long-Form Videos']
    ],
    conTag: 'COLLABORATIONS & INQUIRIES',
    conTitle: "Let's Create Something Impactful Together",
    conSub: 'Open for brand sponsorships, tech/AI app reviews, digital campaigns, and collaborations.',
    form: { name: 'Your Name', email: 'Email Address', topic: 'Inquiry Type', topics: ['Brand Sponsorship / Review', 'Content Collaboration', 'Tech / Social Consultation', 'General Message'], msg: 'Message', btn: 'Send Message', sending: 'Sending...', sent: 'Message Received!', sentSub: 'Thank you for reaching out. I will get back to you soon.', reset: 'Send Another' },
    rights: '© 2026 Md Maniruzzaman (zamanmoni.com). All rights reserved.'
  },
  bn: {
    nav: ['পরিচিতি', 'বিষয়বস্তু', 'ভিডিও', 'এআই ও টুলস', 'যোগাযোগ'],
    badge: 'ডিজিটাল ক্রিয়েটর • টেক ও এআই এডুকেটর • অ্যাপ ডেভেলপার',
    greeting: 'স্বাগতম, আমি',
    name: 'Md Maniruzzaman',
    tagline: 'টেক ও এআই শিক্ষার পাশাপাশি কার্যকর মোবাইল ও ওয়েব অ্যাপ তৈরি।',
    desc: 'স্মার্টফোন অপ্টিমাইজেশন, আধুনিক AI টুলস, সোশ্যাল মিডিয়া গ্রোথ এবং প্রাইভেসি-ফার্স্ট মোবাইল ও ওয়েব অ্যাপ নিয়ে সহজ ও কার্যকর কাজ করছি।',
    cta1: 'সাম্প্রতিক ভিডিও দেখুন',
    cta2: 'কোলাবরেশন করুন',
    stats: [['৪+', 'মূল ক্যাটাগরি'], ['১৫০+', 'টেক ও এআই গাইড'], ['বর্ধনশীল', 'কমিউনিটি']],
    aboutTag: 'আমার সম্পর্কে',
    aboutTitle: 'জটিল টেকনোলজিকে সবার জন্য সহজ করে তোলাই আমার লক্ষ্য',
    aboutP1: 'অ্যান্ড্রয়েড ও আইফোনের গোপন সব প্রোডাক্টিভিটি টিপস থেকে শুরু করে আধুনিক AI টুলসের সঠিক ব্যবহার—সবকিছু সহজ ও প্রাঞ্জল ভাষায় তুলে ধরাই আমার কাজের উদ্দেশ্য।',
    aboutP2: 'প্রযুক্তির পাশাপাশি দৈনন্দিন জীবনের বাস্তব অভিজ্ঞতা, ভ্লগ এবং সৃজনশীল গল্প ইউটিউব ও ফেসবুকের মাধ্যমে শেয়ার করি।',
    highlights: [
      ['কার্যকর টিউটোরিয়াল', 'অপ্রয়োজনীয় কথা ছাড়াই ধাপে ধাপে প্র্যাকটিক্যাল টেক টিপস।'],
      ['স্মার্ট এআই গাইডলাইন', 'ক্রিয়েটর ও পেশাজীবীদের জন্য নিরাপদ ও সেরা AI টুলসের রিভিউ।'],
      ['বাস্তবধর্মী গল্প', 'দৈনন্দিন ভ্লগ এবং জীবনের ইতিবাচক অভিজ্ঞতার শেয়ারিং।']
    ],
    nicheTag: 'কন্টেন্ট ক্যাটাগরি',
    nicheTitle: 'যে বিষয়গুলো নিয়ে কাজ করি',
    nicheSub: 'মানসম্মত ডিজিটাল শিক্ষা এবং আকর্ষণীয় ভিজ্যুয়াল কন্টেন্টের সমন্বয়।',
    niches: [
      ['tech', 'টেক ও স্মার্টফোন টিপস', 'অ্যান্ড্রয়েড ও আইওএস সেটিংস, ব্যাটারি ও স্পিড অপ্টিমাইজেশন এবং লুকানো ফিচারের বিস্তারিত গাইড।', 'টিউটোরিয়াল'],
      ['ai', 'এআই টুলস ও ফিউচার টেক', 'নতুন জেনারেটিভ AI অ্যাপ, স্মার্ট প্রম্পট, ভয়েস ও ভিডিও এআই ওয়ার্কফ্লো এবং অনলাইন নিরাপত্তা।', 'এআই গাইড'],
      ['social', 'সোশ্যাল মিডিয়া গ্রোথ', 'ফেসবুক ও ইউটিউব ক্রিয়েটরদের জন্য অ্যালগরিদম টিপস, রিচ বাড়ানোর কৌশল এবং মনিটাইজেশন।', 'ক্রিয়েটর টিপস'],
      ['lifestyle', 'ডেইলি ভ্লগ ও লাইফস্টাইল', 'কন্টেন্ট তৈরির পেছনের গল্প, পারিবারিক সময়, ভ্রমণ এবং বাংলাদেশের দৈনন্দিন জীবনযাত্রার খণ্ডচিত্র।', 'ভ্লগ ও গল্প'],
      ['development', 'অ্যান্ড্রয়েড ও ওয়েব অ্যাপ ডেভেলপমেন্ট', 'Kotlin ও Jetpack Compose দিয়ে প্রাইভেসি-ফার্স্ট অ্যান্ড্রয়েড অ্যাপ এবং দ্রুতগতির রেসপন্সিভ React ওয়েব অ্যাপ্লিকেশন তৈরি।', 'অ্যাপ ও ওয়েব ডেভ']
    ],
    vidTag: 'নির্বাচিত কন্টেন্ট',
    vidTitle: 'জনপ্রিয় ভিডিও ও প্লেলিস্ট',
    vidSub: 'আপনার পছন্দের বিষয় অনুযায়ী টিউটোরিয়াল, এআই গাইড এবং ভ্লগ দেখুন।',
    tabs: [['all', 'সব'], ['tech', 'টেক টিপস'], ['ai', 'এআই গাইড'], ['social', 'সোশ্যাল গ্রোথ'], ['lifestyle', 'লাইফস্টাইল']],
    watch: 'চ্যানেলে দেখুন',
    videos: [
      {
        id: 'android-speed-reel',
        cat: 'tech',
        plat: 'YouTube & FB',
        dur: '০৮:৪৫',
        title: ANDROID_REEL.title.bn,
        view: 'স্পেশাল গাইড',
        grad: 'from-blue-600 to-cyan-500',
        url: ANDROID_REEL.youtubeUrl,
        embedUrl: ANDROID_REEL.embedUrl
      },
      {
        id: 'ai-tools-2026',
        cat: 'ai',
        plat: 'YouTube',
        dur: '১১:২০',
        title: '২০২৬ সালের সেরা ফ্রি AI টুলস যা আপনার প্রতিদিনের কাজ অর্ধেক কমিয়ে দেবে',
        view: 'ট্রেন্ডিং এআই',
        grad: 'from-violet-600 to-fuchsia-500'
      },
      {
        id: 'organic-reach',
        cat: 'social',
        plat: 'FB Reels & YT',
        dur: '০৬:১৫',
        title: 'বুস্ট ছাড়াই অর্গানিকভাবে ফেসবুক পেজের রিচ ও ফলোয়ার বাড়ানোর সঠিক উপায়',
        view: 'ক্রিয়েটর টিপস',
        grad: 'from-emerald-600 to-teal-500'
      },
      {
        id: 'day-in-life',
        cat: 'lifestyle',
        plat: 'YouTube Vlog',
        dur: '১৪:১০',
        title: 'আমার সারাদিনের ব্যস্ততা: ভিডিও শুটিং সেটআপ ও বিহাইন্ড দ্য সিনস',
        view: 'পার্সোনাল ভ্লগ',
        grad: 'from-amber-500 to-orange-600'
      },
      {
        id: 'battery-backup',
        cat: 'tech',
        plat: 'Short Tutorial',
        dur: '০৩:৩০',
        title: 'ব্যাকগ্রাউন্ড ডাটা খরচ বন্ধ করুন এবং ফোনের ব্যাটারি ব্যাকআপ দ্বিগুণ করুন',
        view: 'কুইক টিপস',
        grad: 'from-sky-600 to-indigo-500'
      },
      {
        id: 'ai-safety',
        cat: 'ai',
        plat: 'YouTube',
        dur: '০৯:৫০',
        title: 'এআই দিয়ে তৈরি ভুয়া ছবি বা ভিডিও চেনার উপায় ও অনলাইনে নিরাপদ থাকার কৌশল',
        view: 'এআই সেফটি',
        grad: 'from-rose-600 to-pink-500'
      }
    ],
    toolTag: 'ক্রিয়েটর টুলকিট',
    toolTitle: 'আমার ব্যবহৃত সেরা টুলস ও রিসোর্স',
    tools: [
      ['আর্টিফিশিয়াল ইন্টেলিজেন্স', 'এআই কন্টেন্ট ও প্রম্পট স্টুডিও', 'ভিডিও স্ক্রিপ্ট আইডিয়া, অনুবাদ এবং স্মার্ট ওয়ার্কফ্লো অটোমেশনের জন্য ব্যবহৃত।'],
      ['ভিডিও প্রোডাকশন', 'মোবাইল ভিডিও এডিটিং স্যুট', 'মোবাইলেই নিখুঁত কালার গ্রেডিং, সাউন্ড ডিজাইন এবং বাংলা-ইংরেজি ক্যাপশন তৈরির জন্য।'],
      ['ডিজিটাল নিরাপত্তা', 'প্রাইভেসি ও সিকিউরিটি চেকলিস্ট', 'টু-ফ্যাক্টর অথেনটিকেশন, মেটাডাটা রিমুভার এবং অ্যাকাউন্ট সুরক্ষার প্রয়োজনীয় টুলস।']
    ],
    socTag: 'কমিউনিটিতে যুক্ত হোন',
    socTitle: 'সোশ্যাল মিডিয়ায় আমাকে ফলো করুন',
    socials: [
      ['Facebook', 'Md Maniruzzaman', 'প্রতিদিনের টেক রিলস, সোশ্যাল মিডিয়া টিপস এবং কমিউনিটি পোস্ট।', 'https://www.facebook.com/share/1CZ5ZPiLYm/', 'ফেসবুকে ফলো করুন', 'মূল প্ল্যাটফর্ম'],
      ['Instagram', '@mzaman.moni', 'বিহাইন্ড দ্য সিনস স্টোরি, লাইফস্টাইল মুহূর্ত এবং কুইক রিলস।', 'https://www.instagram.com/mzaman.moni', 'ইনস্টাগ্রামে ফলো করুন', 'লাইফস্টাইল ও রিলস'],
      ['YouTube', '@moniruzzaman.ru', 'বিস্তারিত টিউটোরিয়াল, এআই গাইড এবং ফুল-লেন্থ ভ্লগ ভিডিও।', 'https://www.youtube.com/@moniruzzaman.ru', 'ইউটিউবে সাবস্ক্রাইব করুন', 'বিস্তারিত ভিডিও']
    ],
    conTag: 'স্পন্সরশিপ ও যোগাযোগ',
    conTitle: 'একসাথে নতুন কিছু তৈরি করা যাক',
    conSub: 'ব্র্যান্ড স্পন্সরশিপ, টেক বা AI অ্যাপ রিভিউ এবং কোলাবরেশনের জন্য মেসেজ পাঠান।',
    form: { name: 'আপনার নাম', email: 'ইমেইল অ্যাড্রেস', topic: 'বিষয় নির্বাচন করুন', topics: ['ব্র্যান্ড স্পন্সরশিপ / রিভিউ', 'কন্টেন্ট কোলাবরেশন', 'টেক / সোশ্যাল পরামর্শ', 'সাধারণ বার্তা'], msg: 'আপনার বার্তা', btn: 'বার্তা পাঠান', sending: 'পাঠানো হচ্ছে...', sent: 'বার্তা পাঠানো হয়েছে!', sentSub: 'যোগাযোগ করার জন্য ধন্যবাদ। শীঘ্রই উত্তর দেব।', reset: 'আরেকটি বার্তা পাঠান' },
    rights: '© ২০২৬ Md Maniruzzaman (zamanmoni.com)। সর্বস্বত্ব সংরক্ষিত।'
  }
};

const PRIVACY_POLICIES = {
  '/privacy-policy/metadata-eraser': {
    en: {
      title: 'MetaData Eraser Privacy Policy',
      subtitle: 'Package name: com.example.metadataeraser',
      sections: [
        {
          title: 'Files and on-device processing',
          paragraphs: [
            'MetaData Eraser processes photos, videos, and audio files that you choose, removing supported metadata and C2PA content credentials on your device. Files are not uploaded to our servers for cleaning.',
            'Cleaning history and app preferences are stored locally on your device and are not sent to developer-operated servers. Any cleaned files you save remain under your device’s file-storage controls.'
          ]
        },
        {
          title: 'Advertising',
          paragraphs: [
            'The free tier uses Google AdMob to display ads. Google may process information such as device identifiers, IP address, approximate location, and ad interactions to deliver, measure, and protect advertising. This processing is governed by Google’s policies and your device and consent settings.'
          ],
          links: [{ label: 'Google Privacy Policy', href: 'https://policies.google.com/privacy' }]
        },
        {
          title: 'In-app purchases',
          paragraphs: [
            'The app uses Google Play Billing for the MetaData Eraser Pro purchase (product ID: meta_data_eraser_pro). Google Play processes payment information. The app receives purchase status to provide the corresponding Pro entitlement; we do not receive your full payment-card details.'
          ]
        },
        {
          title: 'Your choices and contact',
          paragraphs: [
            'You can manage or remove locally stored app data through your device settings. You can also manage advertising and purchase settings through Google Play and your device settings.',
            'For privacy questions, contact Md Maniruzzaman at moniruzzaman.ru@gmail.com or visit zamanmoni.com.'
          ]
        }
      ]
    },
    bn: {
      title: 'MetaData Eraser গোপনীয়তা নীতিমালা',
      subtitle: 'প্যাকেজ নাম: com.example.metadataeraser',
      sections: [
        {
          title: 'ফাইল ও ডিভাইসের অভ্যন্তরে প্রসেসিং',
          paragraphs: [
            'MetaData Eraser আপনি যে ছবি, ভিডিও বা অডিও ফাইল নির্বাচন করেন, সেগুলো থেকে সমর্থিত metadata এবং C2PA content credentials আপনার ডিভাইসেই মুছে দেয়। পরিষ্কার করার জন্য ফাইলগুলো আমাদের সার্ভারে আপলোড করা হয় না।',
            'পরিষ্কার করার ইতিহাস এবং অ্যাপের preference স্থানীয়ভাবে আপনার ডিভাইসে সংরক্ষিত থাকে এবং developer-operated সার্ভারে পাঠানো হয় না। সংরক্ষিত পরিষ্কার করা ফাইলগুলো আপনার ডিভাইসের ফাইল-সংরক্ষণ নিয়ন্ত্রণে থাকে।'
          ]
        },
        {
          title: 'বিজ্ঞাপন',
          paragraphs: [
            'ফ্রি ভার্সনে বিজ্ঞাপন দেখাতে Google AdMob ব্যবহৃত হয়। Google ডিভাইসের শনাক্তকারী, IP address, আনুমানিক location এবং ad interaction-এর মতো তথ্য বিজ্ঞাপন প্রদর্শন, পরিমাপ এবং সুরক্ষার জন্য প্রসেস করতে পারে। এই প্রসেসিং Google-এর নীতিমালা এবং আপনার ডিভাইস ও consent settings দ্বারা নিয়ন্ত্রিত।'
          ],
          links: [{ label: 'Google Privacy Policy', href: 'https://policies.google.com/privacy' }]
        },
        {
          title: 'ইন-অ্যাপ ক্রয়',
          paragraphs: [
            'MetaData Eraser Pro ক্রয়ের জন্য অ্যাপ Google Play Billing ব্যবহার করে (product ID: meta_data_eraser_pro)। Google Play payment তথ্য প্রসেস করে। সংশ্লিষ্ট Pro entitlement দিতে অ্যাপ purchase status গ্রহণ করে; আমরা আপনার পূর্ণ payment-card তথ্য পাই না।'
          ]
        },
        {
          title: 'আপনার বিকল্প ও যোগাযোগ',
          paragraphs: [
            'ডিভাইস settings থেকে স্থানীয়ভাবে সংরক্ষিত অ্যাপ তথ্য ম্যানেজ বা মুছে দিতে পারেন এবং Google Play বা ডিভাইস settings থেকে বিজ্ঞাপন ও purchase setting নিয়ন্ত্রণ করতে পারেন।',
            'গোপনীয়তা সংক্রান্ত প্রশ্নে Md Maniruzzaman-এর সঙ্গে moniruzzaman.ru@gmail.com ঠিকানায় যোগাযোগ করুন অথবা zamanmoni.com দেখুন।'
          ]
        }
      ]
    }
  },
  '/privacy-policy/deen-e-noor': {
    en: {
      title: 'Deen E Noor Privacy Policy',
      lastUpdated: 'Last updated: December 27, 2026',
      back: 'Back to Home',
      sections: [
        {
          title: 'Offline use and runtime content loading',
          paragraphs: [
            'Prayer Times and Qibla bearing are calculated locally on your device using coordinates saved in Android SharedPreferences and Android GeomagneticField data. These calculations do not require sending coordinates to the developer. However, coordinates are not strictly kept on-device: Mosque Finder requests and Google Maps directions may transmit them to the services described below.',
            'Quran pronunciation PNG images, audio recitations, Hadith JSON editions, and transliteration fallbacks are not all stored as offline content. The app loads them over the internet at runtime from quran.gov.bd and www.quran.gov.bd, everyayah.com, cdn.islamic.network, api.alquran.cloud, and cdn.jsdelivr.net.',
            'App preferences are saved locally on your device and are not sent to developer-operated servers. Android backup or device transfer may include SharedPreferences data unless it is excluded by the app’s backup_rules.xml and data_extraction_rules.xml.'
          ]
        },
        {
          title: 'Location and Mosque Finder',
          paragraphs: [
            'Coordinates are stored locally in Android SharedPreferences for Prayer Times and Qibla calculations. When you open Mosque Finder, the app sends a coordinate-based search to OpenStreetMap/Overpass mirrors at overpass-api.de, lz4.overpass-api.de, and overpass.private.coffee, with Nominatim at nominatim.openstreetmap.org and Photon at photon.komoot.io as fallback services. Google Maps directions may also receive your origin and destination coordinates.',
            'The app uses Android Geocoder to look up a district from location coordinates. Whether that lookup uses a network service, and how the request is handled, depends on the device, Android version, and Geocoder provider.'
          ]
        },
        {
          title: 'Firebase Analytics and Crashlytics',
          paragraphs: [
            'Deen E Noor uses Google Firebase Analytics and Firebase Crashlytics, whose network endpoints include firebase.googleapis.com and app-measurement.com.',
            'The app may collect generic feature_open events, consent state, device and operating-system details, and unhandled crash stack traces. The app does not require an account and does not set a developer-assigned user ID or log email addresses or GPS coordinates to Firebase. Firebase SDKs may process Firebase installation or app-instance IDs. Firebase Analytics collection is gated by the UMP consent result; Firebase Crashlytics collection is not gated by the UMP consent flow.'
          ]
        },
        {
          title: 'Advertising and Islamic Web Search',
          paragraphs: [
            'Deen E Noor uses Google AdMob to display ads. Google may process advertising IDs and other device identifiers, IP address, approximate location, and ad interactions through googleads.g.doubleclick.net and pagead2.googlesyndication.com to deliver, measure, and protect advertising. AdMob requests are subject to the app’s UMP consent checks and Google’s policies; Google SDK identifiers may still be processed as described by Google.',
            'Islamic Web Search and WebView traffic are sent to the external search or content service you choose, including html.duckduckgo.com, www.google.com, islamqa.info, hadithbd.com, alkawsar.com, quran.com, sunnah.com, islamhouse.com, and islamweb.net.'
          ],
          links: [{ label: 'Google Privacy Policy', href: 'https://policies.google.com/privacy' }]
        },
        {
          title: 'Your choices and contact',
          paragraphs: [
            'You can remove locally stored app data through your device settings and manage advertising, analytics, and consent choices through available device and app settings.',
            'This disclosure is consistent with the app\'s Google Play Console Data Safety declarations. For privacy questions or requests, contact Md Maniruzzaman through https://zamanmoni.com.'
          ],
          links: [
            { label: 'zamanmoni.com', href: 'https://zamanmoni.com' },
            { label: 'monicse84@gmail.com', href: 'mailto:monicse84@gmail.com' }
          ]
        }
      ]
    },
    bn: {
      title: 'Deen E Noor গোপনীয়তা নীতিমালা',
      lastUpdated: 'সর্বশেষ আপডেট: ২৭ ডিসেম্বর, ২০২৬',
      back: 'হোমে ফিরুন',
      sections: [
        {
          title: 'অফলাইন ব্যবহার ও রানটাইম কন্টেন্ট লোড',
          paragraphs: [
            'নামাজের সময় এবং কিবলার দিকনির্দেশনা আপনার ডিভাইসেই স্থানীয়ভাবে হিসাব করা হয়। অ্যাপ Android SharedPreferences-এ সংরক্ষিত coordinates এবং Android GeomagneticField ডেটা ব্যবহার করে। এই হিসাবের জন্য developer-এর কাছে coordinates পাঠানোর প্রয়োজন হয় না। তবে coordinates শুধু ডিভাইসেই সীমাবদ্ধ থাকে না: নিচে বর্ণিত Mosque Finder অনুরোধ ও Google Maps directions-এ এগুলো সংশ্লিষ্ট service-এ পাঠানো হতে পারে।',
            'কুরআনের উচ্চারণের PNG ছবি, অডিও তিলাওয়াত, হাদিসের JSON edition এবং transliteration fallback সবসময় অফলাইনে সংরক্ষিত থাকে না। অ্যাপ এগুলো চলাকালীনই ইন্টারনেটের মাধ্যমে quran.gov.bd এবং www.quran.gov.bd, everyayah.com, cdn.islamic.network, api.alquran.cloud এবং cdn.jsdelivr.net থেকে লোড করে।',
            'অ্যাপের preferences স্থানীয়ভাবে আপনার ডিভাইসে সংরক্ষিত থাকে এবং developer-operated সার্ভারে পাঠানো হয় না। Android backup বা device transfer-এ SharedPreferences অন্তর্ভুক্ত হতে পারে, যদি app-এর backup_rules.xml এবং data_extraction_rules.xml-এ সেগুলো বাদ না দেওয়া থাকে।'
          ]
        },
        {
          title: 'লোকেশন ও মসজিদ সন্ধান',
          paragraphs: [
            'নামাজের সময় ও কিবলা হিসাবের জন্য coordinates Android SharedPreferences-এ স্থানীয়ভাবে সংরক্ষিত থাকে। Mosque Finder খুললে OpenStreetMap/Overpass mirror overpass-api.de, lz4.overpass-api.de ও overpass.private.coffee-তে coordinates-ভিত্তিক অনুসন্ধান পাঠানো হয়; বিকল্প service হিসেবে Nominatim nominatim.openstreetmap.org এবং Photon photon.komoot.io ব্যবহৃত হতে পারে। Google Maps directions-এ আপনার যাত্রার শুরু ও গন্তব্যের coordinates পাঠানো হতে পারে।',
            'অবস্থান থেকে জেলা নির্ধারণ করতে অ্যাপ Android Geocoder ব্যবহার করে। এই lookup নেটওয়ার্ক service ব্যবহার করে কি না এবং অনুরোধটি কীভাবে প্রক্রিয়া হয় তা device, Android version ও Geocoder provider-এর ওপর নির্ভর করে।'
          ]
        },
        {
          title: 'Firebase Analytics ও Crashlytics',
          paragraphs: [
            'Deen E Noor Google Firebase Analytics এবং Firebase Crashlytics ব্যবহার করে; এদের network endpoint-এর মধ্যে আছে firebase.googleapis.com এবং app-measurement.com।',
            'অ্যাপ generic feature_open event, consent state, device ও operating-system-এর তথ্য এবং unhandled crash stack trace সংগ্রহ করতে পারে। অ্যাপ ব্যবহারে account প্রয়োজন হয় না এবং developer-assigned user ID সেট করা হয় না; Firebase-এ email address বা GPS coordinate log করা হয় না। Firebase SDK installation বা app-instance ID প্রক্রিয়া করতে পারে। Firebase Analytics সংগ্রহ UMP consent result অনুযায়ী নিয়ন্ত্রিত হয়; Firebase Crashlytics সংগ্রহ UMP consent flow দ্বারা নিয়ন্ত্রিত নয়।'
          ]
        },
        {
          title: 'বিজ্ঞাপন ও ইসলামিক ওয়েব সার্চ',
          paragraphs: [
            'Deen E Noor বিজ্ঞাপন দেখাতে Google AdMob ব্যবহার করে। Google বিজ্ঞাপন প্রদর্শন, পরিমাপ ও সুরক্ষার জন্য advertising ID ও অন্যান্য device identifier, IP address, আনুমানিক location এবং ad interaction googleads.g.doubleclick.net ও pagead2.googlesyndication.com-এর মাধ্যমে প্রক্রিয়া করতে পারে। AdMob request অ্যাপের UMP consent check এবং Google-এর নীতিমালার অধীন; Google SDK identifier-ও Google-এর বর্ণনা অনুযায়ী প্রক্রিয়া হতে পারে।',
            'ইসলামিক ওয়েব সার্চ এবং WebView traffic আপনি যে external search বা content service বেছে নেন সেখানে পাঠানো হয়, যেমন html.duckduckgo.com, www.google.com, islamqa.info, hadithbd.com, alkawsar.com, quran.com, sunnah.com, islamhouse.com ও islamweb.net।'
          ],
          links: [{ label: 'Google Privacy Policy', href: 'https://policies.google.com/privacy' }]
        },
        {
          title: 'আপনার বিকল্প ও যোগাযোগ',
          paragraphs: [
            'ডিভাইস settings থেকে স্থানীয়ভাবে সংরক্ষিত অ্যাপ ডেটা মুছে দিতে পারেন এবং উপলব্ধ ডিভাইস ও অ্যাপ settings থেকে বিজ্ঞাপন, analytics এবং consent-এর বিকল্প নিয়ন্ত্রণ করতে পারেন।',
            'এই disclosure অ্যাপের Google Play Console Data Safety declarations-এর সঙ্গে সামঞ্জস্যপূর্ণ। গোপনীয়তা সংক্রান্ত প্রশ্ন বা অনুরোধের জন্য https://zamanmoni.com-এর মাধ্যমে Md Maniruzzaman-এর সঙ্গে যোগাযোগ করুন।'
          ],
          links: [
            { label: 'zamanmoni.com', href: 'https://zamanmoni.com' },
            { label: 'monicse84@gmail.com', href: 'mailto:monicse84@gmail.com' }
          ]
        }
      ]
    }
  }
};

const getPathname = () => window.location.pathname.replace(/\/+$/, '') || '/';

export default function App() {
  const [dark, setDark] = useState(true);
  const [lang, setLang] = useState('en');
  const [tab, setTab] = useState('all');
  const [menu, setMenu] = useState(false);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendErr, setSendErr] = useState('');
  const [imgErr, setImgErr] = useState(false);
  const [pathname, setPathname] = useState(getPathname);
  const [playingId, setPlayingId] = useState(null);

  useEffect(() => {
    const handlePopState = () => setPathname(getPathname());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (e, targetPath) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    if (getPathname() !== targetPath) {
      window.history.pushState({}, '', targetPath);
      setPathname(targetPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setSendErr('');

    const formData = new FormData(e.target);
    formData.append('access_key', '18ee8bd0-4637-4da0-a787-d633dd11bdd7');
    formData.append('subject', `New Inquiry from ${formData.get('name')} - zamanmoni.com`);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.success) {
        setSent(true);
        e.target.reset();
      } else {
        setSendErr(lang === 'bn' ? 'মেসেজ পাঠানো যায়নি, Access Key যাচাই করে আবার চেষ্টা করুন।' : 'Failed to send message. Please verify your access key and try again.');
      }
    } catch {
      setSendErr(lang === 'bn' ? 'নেটওয়ার্ক সমস্যা! পরে আবার চেষ্টা করুন।' : 'Network error. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const t = DATA[lang];
  const vids = tab === 'all' ? t.videos : t.videos.filter((v) => v.cat === tab);
  const ids = ['#about', '#niches', '#videos', '#tools', '#contact'];
  const privacyPolicy = PRIVACY_POLICIES[pathname]?.[lang];

  const iconNiche = (id) => {
    if (id === 'tech') return <Smartphone className="w-6 h-6 text-sky-400" />;
    if (id === 'ai') return <Sparkles className="w-6 h-6 text-violet-400" />;
    if (id === 'social') return <TrendingUp className="w-6 h-6 text-emerald-400" />;
    if (id === 'development') return <Code2 className="w-6 h-6 text-indigo-400" />;
    return <Video className="w-6 h-6 text-amber-400" />;
  };

  const iconSoc = (name) => {
    if (name === 'Facebook') return <Facebook className="w-6 h-6 text-blue-500" />;
    if (name === 'Instagram') return <Instagram className="w-6 h-6 text-pink-500" />;
    return <Youtube className="w-6 h-6 text-red-500" />;
  };

  if (privacyPolicy) {
    return (
      <div className={`min-h-screen transition-colors duration-300 ${dark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
        <header className={`border-b ${dark ? 'bg-slate-950/85 border-slate-800' : 'bg-white/85 border-slate-200'}`}>
          <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
            <a href="/" onClick={(e) => navigateTo(e, '/')} className="font-bold hover:text-sky-500 transition-colors">Md Maniruzzaman</a>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLang(lang === 'en' ? 'bn' : 'en')}
                aria-label={lang === 'en' ? 'Switch to Bangla' : 'Switch to English'}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${dark ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'}`}
              >
                <Globe className="w-3.5 h-3.5 text-sky-500" /><span>{lang === 'en' ? 'বাংলা' : 'EN'}</span>
              </button>
              <button
                type="button"
                onClick={() => setDark(!dark)}
                aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
                className={`p-2 rounded-full border cursor-pointer ${dark ? 'bg-slate-900 border-slate-700 text-amber-400' : 'bg-slate-100 border-slate-300 text-slate-700'}`}
              >
                {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
          <a
            href="/"
            onClick={(e) => navigateTo(e, '/')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-colors ${dark ? 'bg-slate-900 border-slate-700 hover:bg-slate-800' : 'bg-white border-slate-300 hover:bg-slate-100'}`}
          >
            <ArrowLeft className="w-4 h-4" /> {privacyPolicy.back || (lang === 'bn' ? 'হোমে ফিরুন' : 'Back to Home')}
          </a>
          <article className={`mt-8 p-6 sm:p-10 rounded-3xl border ${dark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{privacyPolicy.title}</h1>
            {privacyPolicy.subtitle && <p className={`mt-3 text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{privacyPolicy.subtitle}</p>}
            {privacyPolicy.lastUpdated && <p className={`mt-3 text-sm font-medium ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{privacyPolicy.lastUpdated}</p>}
            <div className="mt-8 space-y-4">
              {privacyPolicy.sections.map((section, index) => (
                <details
                  key={section.title}
                  open={index === 0}
                  className={`group rounded-2xl border ${dark ? 'bg-slate-950/40 border-slate-800' : 'bg-slate-50 border-slate-200'}`}
                >
                  <summary className="list-none cursor-pointer px-5 py-4 sm:px-6 flex items-center justify-between gap-4 font-bold text-base sm:text-lg">
                    <span>{section.title}</span>
                    <ChevronDown className={`w-5 h-5 shrink-0 text-sky-500 transition-transform duration-200 group-open:rotate-180`} />
                  </summary>
                  <div className={`px-5 pb-5 sm:px-6 sm:pb-6 space-y-3 leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
                    {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    {section.links && (
                      <p className="flex flex-wrap gap-x-4 gap-y-2">
                        {section.links.map((link) => (
                          <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="text-sky-500 hover:underline">{link.label}</a>
                        ))}
                      </p>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </article>
        </main>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${dark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <header className={`sticky top-0 z-50 backdrop-blur-xl border-b ${dark ? 'bg-slate-950/85 border-slate-800' : 'bg-white/85 border-slate-200'}`}>
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="#" className="w-10 h-10 rounded-xl overflow-hidden bg-gradient-to-tr from-sky-500 to-violet-600 p-0.5 shadow-lg">
            {!imgErr ? <img src="/Moniruzzaman.png" alt="Md Maniruzzaman" onError={() => setImgErr(true)} className="w-full h-full object-cover object-top rounded-[10px]" /> : <div className="w-full h-full flex items-center justify-center text-white font-bold">ZM</div>}
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {t.nav.map((n, i) => <a key={i} href={ids[i]} className="hover:text-sky-500 transition-colors">{n}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={() => setLang(lang === 'en' ? 'bn' : 'en')} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${dark ? 'bg-slate-900 border-slate-700 text-slate-200' : 'bg-slate-100 border-slate-300 text-slate-800'}`}>
              <Globe className="w-3.5 h-3.5 text-sky-500" /><span>{lang === 'en' ? 'বাংলা' : 'EN'}</span>
            </button>
            <button onClick={() => setDark(!dark)} className={`p-2 rounded-full border cursor-pointer ${dark ? 'bg-slate-900 border-slate-700 text-amber-400' : 'bg-slate-100 border-slate-300 text-slate-700'}`}>
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button onClick={() => setMenu(!menu)} className={`md:hidden p-2 rounded-lg border ${dark ? 'border-slate-800' : 'border-slate-200'}`}>
              {menu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {menu && (
          <div className={`md:hidden px-4 py-3 border-b space-y-2 text-sm font-medium ${dark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
            {t.nav.map((n, i) => <a key={i} href={ids[i]} onClick={() => setMenu(false)} className="block py-1 hover:text-sky-500">{n}</a>)}
          </div>
        )}
      </header>

      <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-gradient-to-r from-sky-500/20 to-violet-600/20 blur-3xl" />
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-12 gap-10 items-center relative">
          <div className="lg:col-span-7 space-y-5">
            <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border ${dark ? 'bg-sky-500/10 border-sky-500/30 text-sky-400' : 'bg-sky-50 border-sky-200 text-sky-700'}`}>
              <Sparkles className="w-3.5 h-3.5" /><span>{t.badge}</span>
            </div>
            <div>
              <p className={`text-base font-medium ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{t.greeting}</p>
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-sky-400 via-blue-500 to-violet-500 bg-clip-text text-transparent pb-1">{t.name}</h1>
              <p className="text-xl sm:text-2xl font-semibold pt-2">{t.tagline}</p>
            </div>
            <p className={`text-base leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{t.desc}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a href="#videos" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-sky-500 to-blue-600 shadow-lg shadow-sky-500/25">
                <Play className="w-4 h-4 fill-current" /> {t.cta1}
              </a>
              <a href="#contact" className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm border ${dark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-300'}`}>
                {t.cta2} <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
            <div className={`grid grid-cols-3 gap-4 pt-5 border-t ${dark ? 'border-slate-800' : 'border-slate-200'}`}>
              {t.stats.map(([val, lbl], i) => (
                <div key={i}>
                  <div className="text-xl sm:text-2xl font-extrabold text-sky-500">{val}</div>
                  <div className={`text-xs sm:text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className={`rounded-3xl p-6 border shadow-2xl ${dark ? 'bg-slate-900/80 border-slate-800' : 'bg-white border-slate-200'}`}>
              <div className="flex items-center gap-4 pb-5 border-b border-slate-800/40">
                <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-sky-500 to-violet-600 p-0.5 shrink-0">
                  {!imgErr ? <img src="/Moniruzzaman.png" alt="Md Maniruzzaman" onError={() => setImgErr(true)} className="w-full h-full object-cover object-top rounded-[14px]" /> : <div className="w-full h-full flex items-center justify-center text-white font-bold text-2xl">MM</div>}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-bold text-lg">Md Maniruzzaman</h2>
                    <UserCheck className="w-4 h-4 text-sky-500" />
                  </div>
                  <p className="text-xs text-sky-500 font-medium">@moniruzzaman.ru</p>
                  <span className="inline-block mt-2 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">● Active Creator</span>
                </div>
              </div>
              <div className="py-4 space-y-2.5 text-sm">
                <div className={`flex items-center justify-between p-3 rounded-xl ${dark ? 'bg-slate-950/70' : 'bg-slate-50'}`}>
                  <span className="flex items-center gap-2.5 font-medium"><Smartphone className="w-4 h-4 text-sky-500" /> Android & iOS Productivity</span>
                  <span className="text-xs font-semibold text-sky-500">Tech</span>
                </div>
                <div className={`flex items-center justify-between p-3 rounded-xl ${dark ? 'bg-slate-950/70' : 'bg-slate-50'}`}>
                  <span className="flex items-center gap-2.5 font-medium"><Cpu className="w-4 h-4 text-violet-500" /> Generative AI & Safety</span>
                  <span className="text-xs font-semibold text-violet-500">AI</span>
                </div>
                <div className={`flex items-center justify-between p-3 rounded-xl ${dark ? 'bg-slate-950/70' : 'bg-slate-50'}`}>
                  <span className="flex items-center gap-2.5 font-medium"><Share2 className="w-4 h-4 text-emerald-500" /> Social Media & Vlogs</span>
                  <span className="text-xs font-semibold text-emerald-500">Creator</span>
                </div>
              </div>
              <div className="pt-2 flex gap-2">
                <a href="https://www.facebook.com/share/1CZ5ZPiLYm/" target="_blank" rel="noreferrer" className={`flex-1 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border ${dark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'}`}>
                  <Facebook className="w-4 h-4 text-blue-500" /> Facebook
                </a>
                <a href="https://www.instagram.com/mzaman.moni" target="_blank" rel="noreferrer" className={`flex-1 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border ${dark ? 'bg-slate-800 border-slate-700' : 'bg-slate-100 border-slate-200'}`}>
                  <Instagram className="w-4 h-4 text-pink-500" /> Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className={`py-16 border-y ${dark ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="max-w-6xl mx-auto px-4 grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold tracking-widest uppercase text-sky-500">{t.aboutTag}</span>
            <h2 className="text-3xl font-bold">{t.aboutTitle}</h2>
            <p className={dark ? 'text-slate-300' : 'text-slate-600'}>{t.aboutP1}</p>
            <p className={dark ? 'text-slate-400' : 'text-slate-600'}>{t.aboutP2}</p>
          </div>
          <div className="lg:col-span-6 grid gap-4">
            {t.highlights.map(([title, desc], i) => (
              <div key={i} className={`p-5 rounded-2xl border flex items-start gap-3.5 ${dark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <div className="p-2 rounded-lg bg-sky-500/10 text-sky-500"><ShieldCheck className="w-5 h-5" /></div>
                <div><h3 className="font-bold">{title}</h3><p className={`text-sm mt-1 ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="niches" className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold tracking-widest uppercase text-sky-500">{t.nicheTag}</span>
            <h2 className="text-3xl font-bold">{t.nicheTitle}</h2>
            <p className={dark ? 'text-slate-400' : 'text-slate-600'}>{t.nicheSub}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.niches.map(([id, title, desc, tag]) => (
              <div key={id} className={`p-6 rounded-2xl border ${dark ? 'bg-slate-900/70 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${dark ? 'bg-slate-950' : 'bg-slate-100'}`}>{iconNiche(id)}</div>
                  <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${dark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'}`}>{tag}</span>
                </div>
                <h3 className="text-lg font-bold mb-2">{title}</h3>
                <p className={`text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="videos" className={`py-16 border-y ${dark ? 'bg-slate-900/40 border-slate-800' : 'bg-slate-100/70 border-slate-200'}`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div className="space-y-1">
              <span className="text-xs font-bold tracking-widest uppercase text-sky-500">{t.vidTag}</span>
              <h2 className="text-3xl font-bold">{t.vidTitle}</h2>
              <p className={dark ? 'text-slate-400' : 'text-slate-600'}>{t.vidSub}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {t.tabs.map(([id, label]) => (
                <button key={id} onClick={() => setTab(id)} className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${tab === id ? 'bg-sky-500 text-white' : dark ? 'bg-slate-900 text-slate-300 border border-slate-800' : 'bg-white text-slate-700 border border-slate-200'}`}>{label}</button>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {vids.map((vid) => {
              const isPlaying = playingId === vid.id && Boolean(vid.embedUrl);
              return (
                <div key={vid.id} className={`rounded-2xl overflow-hidden border flex flex-col justify-between ${dark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200 shadow-sm'}`}>
                  <div>
                    {isPlaying ? (
                      <div className="relative h-64 bg-black">
                        <iframe
                          src={vid.embedUrl}
                          title={vid.title}
                          className="w-full h-full border-0"
                          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                          allowFullScreen
                        />
                        <button
                          type="button"
                          onClick={() => setPlayingId(null)}
                          aria-label="Close video player"
                          className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-black/70 text-white hover:bg-black cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className={`h-40 bg-gradient-to-br ${vid.grad} p-4 flex flex-col justify-between text-white`}>
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="px-2 py-0.5 rounded bg-black/30">{vid.plat}</span>
                          <span className="px-2 py-0.5 rounded bg-black/40">{vid.dur}</span>
                        </div>
                        {vid.embedUrl ? (
                          <button
                            type="button"
                            onClick={() => setPlayingId(vid.id)}
                            aria-label={`Play ${vid.title}`}
                            className="self-center w-11 h-11 rounded-full bg-white/25 hover:bg-white/35 transition-colors flex items-center justify-center cursor-pointer"
                          >
                            <Play className="w-5 h-5 fill-white" />
                          </button>
                        ) : (
                          <div className="self-center w-11 h-11 rounded-full bg-white/20 flex items-center justify-center">
                            <Play className="w-5 h-5 fill-white" />
                          </div>
                        )}
                        <span className="text-[11px]">{vid.view}</span>
                      </div>
                    )}
                    <div className="p-5"><h3 className="font-bold text-base">{vid.title}</h3></div>
                  </div>
                  <div className="px-5 pb-5">
                    <a
                      href={vid.url || 'https://www.youtube.com/@moniruzzaman.ru'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-500 hover:underline"
                    >
                      {t.watch} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="tools" className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold tracking-widest uppercase text-sky-500">{t.toolTag}</span>
            <h2 className="text-3xl font-bold">{t.toolTitle}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {t.tools.map(([cat, name, desc], i) => (
              <div key={i} className={`p-6 rounded-2xl border ${dark ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="flex items-center gap-2 text-xs font-semibold text-sky-500 mb-2"><Layers className="w-4 h-4" /> {cat}</div>
                <h3 className="text-lg font-bold mb-2">{name}</h3>
                <p className={`text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`py-16 border-t ${dark ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'}`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <span className="text-xs font-bold tracking-widest uppercase text-sky-500">{t.socTag}</span>
            <h2 className="text-3xl font-bold">{t.socTitle}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {t.socials.map(([name, handle, desc, url, cta, badge], i) => (
              <a key={i} href={url} target="_blank" rel="noreferrer" className={`p-6 rounded-2xl border flex flex-col justify-between ${dark ? 'bg-slate-950 border-slate-800 hover:border-sky-500' : 'bg-slate-50 border-slate-200 hover:border-sky-400'}`}>
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <div className={`p-3 rounded-xl ${dark ? 'bg-slate-900' : 'bg-white'}`}>{iconSoc(name)}</div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-400">{badge}</span>
                  </div>
                  <h3 className="text-xl font-bold">{name}</h3>
                  <p className="text-xs font-medium text-sky-500 mb-2">{handle}</p>
                  <p className={`text-sm mb-5 ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{desc}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-sky-500">{cta} <ArrowUpRight className="w-4 h-4" /></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-16">
        <div className="max-w-3xl mx-auto px-4">
          <div className={`rounded-3xl p-7 sm:p-10 border shadow-xl ${dark ? 'bg-slate-900/90 border-slate-800' : 'bg-white border-slate-200'}`}>
            <div className="text-center mb-7 space-y-2">
              <span className="text-xs font-bold tracking-widest uppercase text-sky-500">{t.conTag}</span>
              <h2 className="text-2xl sm:text-3xl font-bold">{t.conTitle}</h2>
              <p className={`text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{t.conSub}</p>
            </div>
            {sent ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                <h3 className="text-xl font-bold">{t.form.sent}</h3>
                <p className="text-sm text-slate-400">{t.form.sentSub}</p>
                <button onClick={() => setSent(false)} className="px-5 py-2 rounded-xl text-xs font-semibold bg-sky-500 text-white cursor-pointer">{t.form.reset}</button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input name="name" required placeholder={t.form.name} className={`w-full px-4 py-3 rounded-xl text-sm border outline-none ${dark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300'}`} />
                  <input name="email" type="email" required placeholder={t.form.email} className={`w-full px-4 py-3 rounded-xl text-sm border outline-none ${dark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300'}`} />
                </div>
                <select name="topic" className={`w-full px-4 py-3 rounded-xl text-sm border outline-none ${dark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300'}`}>
                  {t.form.topics.map((tp, i) => <option key={i} value={tp}>{tp}</option>)}
                </select>
                <textarea name="message" rows={4} required placeholder={t.form.msg} className={`w-full px-4 py-3 rounded-xl text-sm border outline-none ${dark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300'}`} />
                {sendErr && <p className="text-xs text-rose-500 font-medium">{sendErr}</p>}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  
                  <button type="submit" disabled={sending} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-sky-500 to-blue-600 cursor-pointer disabled:opacity-60">
                    <Send className="w-4 h-4" /> {sending ? t.form.sending : t.form.btn}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className={`py-8 border-t text-xs text-center ${dark ? 'bg-slate-950 border-slate-900 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'}`}>
        <p>{t.rights}</p>
        <nav aria-label="Privacy policies" className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2 px-4">
          <a href="/privacy-policy/metadata-eraser" onClick={(e) => navigateTo(e, '/privacy-policy/metadata-eraser')} className="hover:text-sky-500 transition-colors">MetaData Eraser Privacy Policy</a>
          <a href="/privacy-policy/deen-e-noor" onClick={(e) => navigateTo(e, '/privacy-policy/deen-e-noor')} className="hover:text-sky-500 transition-colors">Deen E Noor Privacy Policy</a>
        </nav>
      </footer>
    </div>
  );
}
