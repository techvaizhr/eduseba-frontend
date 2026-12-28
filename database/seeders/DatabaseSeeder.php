<?php

namespace Database\Seeders;

use App\Models\SiteSetting;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        if (! User::where('email', 'admin@edusheba.com')->exists()) {
            User::create([
                'name' => 'EduSheba Admin',
                'email' => 'admin@edusheba.com',
                'password' => Hash::make('12345678'),
            ]);
        }

        $defaults = [
            'brand_name' => 'EduSheba',
            'brand_tagline_bn' => 'স্মার্ট শিক্ষা প্রতিষ্ঠান ম্যানেজমেন্ট সফটওয়্যার',
            'brand_tagline_en' => 'Smart School, College & Madrasah Management Software',
            'brand_logo' => '',
            'brand_favicon' => '',
            'primary_color' => '#4f46e5',
            'accent_color' => '#0d9488',
            'demo_url' => 'https://demo.edusheba.com',
            'demo_btn_bn' => 'লাইভ ডেমো দেখুন',
            'demo_btn_en' => 'View Live Demo',
            'whatsapp_number' => '8801700000000',
            'whatsapp_default_msg' => 'আসসালামু আলাইকুম, আমি EduSheba সফটওয়্যার সম্পর্কে বিস্তারিত ও ডেমো জানতে চাই।',
            'contact_phone' => '01700-000000',
            'contact_email' => 'hello@edusheba.com',
            'contact_address_bn' => 'ঢাকা, বাংলাদেশ',
            'contact_address_en' => 'Dhaka, Bangladesh',
            'facebook_url' => '',
            'youtube_url' => '',
            'hero_badge_bn' => 'বাংলাদেশের আধুনিক স্কুল, কলেজ ও মাদ্রাসার জন্য #১ সফটওয়্যার',
            'hero_badge_en' => '#1 Management Software for Schools, Colleges & Madrasahs',
            'hero_title_bn' => 'আপনার শিক্ষা প্রতিষ্ঠান পরিচালনা করুন সম্পূর্ণ অটোমেটিক ও স্মার্টভাবে',
            'hero_title_en' => 'Automate & Digitize Your Entire Educational Institution',
            'hero_subtitle_bn' => 'অটো ক্লাস রুটিন, ZKTeco ক্লাউড হাজিরা ও SMS, অনলাইন ভর্তি, bKash/SSLCommerz/shurjoPay পেমেন্ট, পরীক্ষার ফলাফল, হিসাব-নিকাশ এবং Google Drive অটো-ব্যাকআপ — সব এক প্ল্যাটফর্মে।',
            'hero_subtitle_en' => 'Auto class routine, ZKTeco cloud attendance & SMS, online admission, BD payment gateways, exam tabulation, accounts & payroll, and Google Drive auto-backup in one dedicated platform.',
            'hero_image' => '',
            'youtube_video_url' => '',
            'video_title_bn' => 'মাত্র ২ মিনিটে দেখে নিন EduSheba কীভাবে আপনার প্রতিষ্ঠানকে স্মার্ট করবে',
            'video_title_en' => 'Watch How EduSheba Automates Your Institution in 2 Minutes',
            'video_subtitle_bn' => 'অটো রুটিন, বায়োমেট্রিক হাজিরা, অনলাইন ভর্তি ও হিসাব-নিকাশের সম্পূর্ণ লাইভ ওয়াকথ্রু।',
            'video_subtitle_en' => 'Complete walkthrough of auto routine, biometric attendance, online admission & accounts.',
            'video_autoplay' => '1',
            'show_video' => '1',
            'stats_json' => json_encode([
                ['value' => '150+', 'label_bn' => 'সক্রিয় প্রতিষ্ঠান', 'label_en' => 'Active Institutions'],
                ['value' => '45,000+', 'label_bn' => 'শিক্ষার্থী ম্যানেজড', 'label_en' => 'Students Managed'],
                ['value' => '99.9%', 'label_bn' => 'সার্ভার আপটাইম', 'label_en' => 'Server Uptime'],
                ['value' => '24/7', 'label_bn' => 'ডেডিকেটেড সাপোর্ট', 'label_en' => 'Dedicated Support'],
            ], JSON_UNESCAPED_UNICODE),
            'features_json' => json_encode([
                [
                    'icon' => 'CalendarClock',
                    'title_bn' => '১-ক্লিক অটো রুটিন ও টিফিন ব্রেক',
                    'title_en' => '1-Click Auto Routine',
                    'desc_bn' => 'শিক্ষক, শাখা, রুম ও শিফট অনুযায়ী কোনো কনফ্লিক্ট ছাড়াই স্বয়ংক্রিয় ক্লাস রুটিন তৈরি ও ড্র্যাগ-ড্রপ এডিট।',
                    'desc_en' => 'Conflict-free automatic class routine by teacher, section, room & shift with drag-and-drop editing.',
                ],
                [
                    'icon' => 'Fingerprint',
                    'title_bn' => 'ZKTeco ক্লাউড ও সিমুলেটর হাজিরা',
                    'title_en' => 'ZKTeco Cloud & Simulator',
                    'desc_bn' => 'ZKTeco ADMS মেশিন, মোবাইল সিমুলেটর ও WiFi IP রেস্ট্রিকশনসহ রিয়েল-টাইম Check-In/Out ও অভিভাবক SMS।',
                    'desc_en' => 'Direct ZKTeco ADMS cloud push, kiosk simulator, WiFi IP lock, and instant guardian SMS alerts.',
                ],
                [
                    'icon' => 'CreditCard',
                    'title_bn' => 'অনলাইন ভর্তি ও ৫টি পেমেন্ট গেটওয়ে',
                    'title_en' => 'Online Admission & 5 Gateways',
                    'desc_bn' => 'bKash, SSLCommerz, shurjoPay, aamarPay ও EPS গেটওয়ের মাধ্যমে ভর্তি ও শিক্ষার্থীর বকেয়া ফি আদায়।',
                    'desc_en' => 'Collect admission and student fees online via bKash, SSLCommerz, shurjoPay, aamarPay & EPS.',
                ],
                [
                    'icon' => 'FileSpreadsheet',
                    'title_bn' => 'পরীক্ষা, ট্যাবুলেশন ও মার্কশিট',
                    'title_en' => 'Exams, Tabulation & Marksheet',
                    'desc_bn' => 'সৃজনশীল/MCQ নম্বর এন্ট্রি, অটো GPA/গ্রেড হিসাব, প্রবেশপত্র ও ১-ক্লিক PDF মার্কশিট প্রিন্ট।',
                    'desc_en' => 'Auto GPA/grade calculation, admit cards, tabulation sheets, and instant PDF marksheets.',
                ],
                [
                    'icon' => 'Landmark',
                    'title_bn' => 'হিসাব-নিকাশ, খরচ ও বেতন (Payroll)',
                    'title_en' => 'Accounts, Expenses & Payroll',
                    'desc_bn' => 'দৈনিক ফি কালেকশন, বকেয়া তালিকা, শিক্ষক-স্টাফ বেতন শিট এবং অটোমেটিক ব্যালেন্স শিট রিপোর্ট।',
                    'desc_en' => 'Daily fee receipts, due tracking, teacher payroll sheets, and real-time balance sheet reports.',
                ],
                [
                    'icon' => 'Sparkles',
                    'title_bn' => 'এআই প্রশ্ন তৈরি ও স্টাডি অ্যাসিস্ট্যান্ট',
                    'title_en' => 'AI Question & Study Assistant',
                    'desc_bn' => 'অধ্যায় ও সিলেবাস অনুযায়ী প্রশ্নপত্র তৈরি এবং শিক্ষক-শিক্ষার্থীদের জন্য স্মার্ট এআই সহায়তা।',
                    'desc_en' => 'Generate syllabus-aligned exam questions and provide smart AI assistance for teachers & students.',
                ],
                [
                    'icon' => 'Cloud',
                    'title_bn' => 'Google Drive অটো-ব্যাকআপ ও রিস্টোর',
                    'title_en' => 'Google Drive Auto-Backup',
                    'desc_bn' => 'প্রতিদিন নির্ধারিত সময়ে ডাটাবেজ ও ছবিসহ পূর্ণাঙ্গ ব্যাকআপ সরাসরি Google Drive-এ সংরক্ষিত হয়।',
                    'desc_en' => 'Scheduled automatic full database and media backup to Google Drive with one-click restore.',
                ],
                [
                    'icon' => 'Globe',
                    'title_bn' => 'প্রতিষ্ঠানের নিজস্ব ডাইনামিক ওয়েবসাইট',
                    'title_en' => 'Dynamic Institution Website',
                    'desc_bn' => 'নোটিশ বোর্ড, ইমেজ গ্যালারি, অনলাইন রেজাল্ট ও বাংলা-ইংরেজি দ্বৈত ভাষার আধুনিক ওয়েবসাইট।',
                    'desc_en' => 'Complete public website with notice board, gallery, online result check, and Bangla/English toggle.',
                ],
            ], JSON_UNESCAPED_UNICODE),
            'plans_json' => json_encode([
                [
                    'name_bn' => 'মাসিক প্যাকেজ (Standard)',
                    'name_en' => 'Monthly Standard',
                    'price_bn' => '৳ ১,৫০০',
                    'price_en' => '৳ 1,500',
                    'period_bn' => '/ মাস',
                    'period_en' => '/ month',
                    'badge_bn' => 'জনপ্রিয়',
                    'badge_en' => 'Popular',
                    'highlighted' => false,
                    'features_bn' => [
                        'প্রতিষ্ঠানের জন্য আলাদা ডেডিকেটেড ডাটাবেজ',
                        'ডাইনামিক ওয়েবসাইট ও অনলাইন ভর্তি',
                        'অটো রুটিন, পরীক্ষা ও রেজাল্ট শিট',
                        'হিসাব, ফি কালেকশন ও SMS ইন্টিগ্রেশন',
                        '২৪/৭ হোয়াটসঅ্যাপ ও ফোন সাপোর্ট',
                    ],
                    'features_en' => [
                        'Dedicated database per institution',
                        'Dynamic website & online admission',
                        'Auto routine, exams & result sheets',
                        'Accounts, fee collection & SMS alerts',
                        '24/7 WhatsApp & phone support',
                    ],
                ],
                [
                    'name_bn' => 'বাৎসরিক সেভার (Annual)',
                    'name_en' => 'Annual Saver',
                    'price_bn' => '৳ ১৫,০০০',
                    'price_en' => '৳ 15,000',
                    'period_bn' => '/ বছর (২ মাস ফ্রি)',
                    'period_en' => '/ year (2 months free)',
                    'badge_bn' => 'সেরা অফার',
                    'badge_en' => 'Best Value',
                    'highlighted' => true,
                    'features_bn' => [
                        'স্ট্যান্ডার্ড প্যাকেজের সকল সুবিধা',
                        'ZKTeco ক্লাউড হাজিরা ও কিয়স্ক সিমুলেটর',
                        'bKash / SSLCommerz / shurjoPay গেটওয়ে',
                        'Google Drive অটো-ব্যাকআপ সেটআপ',
                        'ফ্রি কাস্টম ডোমেইন ও SSL কনফিগারেশন',
                    ],
                    'features_en' => [
                        'All Standard package features',
                        'ZKTeco cloud attendance & simulator',
                        'bKash / SSLCommerz / shurjoPay gateways',
                        'Google Drive scheduled auto-backup',
                        'Free custom domain & SSL setup',
                    ],
                ],
                [
                    'name_bn' => 'এআই ও এন্টারপ্রাইজ (Pro)',
                    'name_en' => 'AI & Enterprise',
                    'price_bn' => 'কাস্টম',
                    'price_en' => 'Custom',
                    'period_bn' => '/ প্রতিষ্ঠানের চাহিদা অনুযায়ী',
                    'period_en' => '/ tailored to needs',
                    'badge_bn' => 'AI যুক্ত',
                    'badge_en' => 'With AI',
                    'highlighted' => false,
                    'features_bn' => [
                        'সকল প্রিমিয়াম মডিউল ও ডেডিকেটেড সার্ভার',
                        'এআই প্রশ্নপত্র তৈরি ও স্টাডি অ্যাসিস্ট্যান্ট',
                        'কাস্টম ফিচার ও হার্ডওয়্যার ব্রিজ সাপোর্ট',
                        'অন-সাইট বা অনলাইন স্টাফ ট্রেনিং',
                        'অগ্রাধিকার ভিত্তিক লাইভ সাপোর্ট',
                    ],
                    'features_en' => [
                        'All premium modules & dedicated server',
                        'AI question generator & study assistant',
                        'Custom features & hardware bridge support',
                        'Online or on-site staff training',
                        'Priority live support',
                    ],
                ],
            ], JSON_UNESCAPED_UNICODE),
            'faqs_json' => json_encode([
                [
                    'q_bn' => 'প্রতিটি প্রতিষ্ঠানের ডাটা কি আলাদা থাকে?',
                    'q_en' => 'Is each institution\'s data kept separate?',
                    'a_bn' => 'হ্যাঁ, প্রতিটি প্রতিষ্ঠানের জন্য সম্পূর্ণ আলাদা ডাটাবেজ ও নিজস্ব ডোমেইনে সফটওয়্যারটি হোস্ট করা হয়, তাই আপনার ডাটা ১০০% নিরাপদ ও নিয়ন্ত্রিত থাকে।',
                    'a_en' => 'Yes, every institution gets its own dedicated database and custom domain, ensuring 100% data privacy and control.',
                ],
                [
                    'q_bn' => 'ZKTeco মেশিন ছাড়া কি হাজিরা নেওয়া যাবে?',
                    'q_en' => 'Can we take attendance without a ZKTeco device?',
                    'a_bn' => 'অবশ্যই! আমাদের বিল্ট-ইন ডিভাইস সিমুলেটর (কিয়স্ক মোড), শিক্ষক/স্টাফদের WiFi IP হাজিরা এবং শ্রেণিভিত্তিক ম্যানুয়াল হাজিরা সিস্টেম রয়েছে।',
                    'a_en' => 'Yes! You can use our built-in Device Simulator (Kiosk mode), WiFi IP staff self-attendance, or standard manual attendance.',
                ],
                [
                    'q_bn' => 'কত সময়ের মধ্যে সফটওয়্যারটি চালু করা যায়?',
                    'q_en' => 'How quickly can we get started?',
                    'a_bn' => 'আপনার ডোমেইন ও তথ্য পাওয়ার পর মাত্র ২৪ ঘণ্টার মধ্যেই পুরো সফটওয়্যার, ওয়েবসাইট ও পেমেন্ট গেটওয়ে রেডি করে বুঝিয়ে দেওয়া হয়।',
                    'a_en' => 'Within 24 hours of receiving your domain and school details, we set up and hand over the complete live system.',
                ],
            ], JSON_UNESCAPED_UNICODE),
            'testimonials_json' => json_encode([
                [
                    'name_bn' => 'মাওলানা আব্দুল করিম',
                    'name_en' => 'Maulana Abdul Karim',
                    'role_bn' => 'অধ্যক্ষ, আল-হিকমাহ আদর্শ মাদ্রাসা',
                    'role_en' => 'Principal, Al-Hikmah Ideal Madrasah',
                    'quote_bn' => 'অটো রুটিন আর ZKTeco হাজিরা SMS চালু করার পর অভিভাবকদের আস্থা অনেক বেড়েছে। এখন এক ক্লিকেই সব রিপোর্ট পাওয়া যায়।',
                    'quote_en' => 'After launching auto routine and ZKTeco attendance SMS, parent trust grew tremendously. Everything is one click away.',
                ],
                [
                    'name_bn' => 'প্রফেসর রফিকুল ইসলাম',
                    'name_en' => 'Prof. Rafiqul Islam',
                    'role_bn' => 'প্রধান শিক্ষক, গ্রিনফিল্ড হাই স্কুল',
                    'role_en' => 'Headmaster, Greenfield High School',
                    'quote_bn' => 'অনলাইন ভর্তি ও bKash/shurjoPay পেমেন্ট ইন্টিগ্রেশন আমাদের অফিসের চাপ ৭০% কমিয়ে দিয়েছে।',
                    'quote_en' => 'Online admission and bKash/shurjoPay integration reduced our office workload by 70%.',
                ],
            ], JSON_UNESCAPED_UNICODE),
            'show_features' => '1',
            'show_pricing' => '1',
            'show_testimonials' => '1',
            'show_faq' => '1',
            'show_contact' => '1',
            'footer_text_bn' => 'শিক্ষা প্রতিষ্ঠানের ডিজিটাল রূপান্তরের বিশ্বস্ত সহযোগী।',
            'footer_text_en' => 'Your trusted partner in educational digital transformation.',
            'seo_title' => 'EduSheba — স্মার্ট স্কুল, কলেজ ও মাদ্রাসা ম্যানেজমেন্ট সফটওয়্যার',
            'seo_description' => 'অটো রুটিন, বায়োমেট্রিক/ZKTeco ক্লাউড হাজিরা, অনলাইন ভর্তি, পেমেন্ট গেটওয়ে, SMS এবং Google Drive অটো-ব্যাকআপসহ পূর্ণাঙ্গ শিক্ষা প্রতিষ্ঠান ম্যানেজমেন্ট সিস্টেম।',
        ];

        foreach ($defaults as $key => $val) {
            SiteSetting::firstOrCreate(['key' => $key], ['value' => $val]);
        }
    }
}
