<?php

namespace Database\Seeders;

use App\Models\Guide;
use Illuminate\Database\Seeder;

class GuideSeeder extends Seeder
{
    public function run(): void
    {
        $starters = [
            ['slug' => 'madrasa-management-software', 'title' => 'মাদ্রাসা ম্যানেজমেন্ট সফটওয়্যার — সম্পূর্ণ গাইড', 'category' => 'মাদ্রাসা'],
            ['slug' => 'school-college-management-software', 'title' => 'স্কুল ও কলেজ ম্যানেজমেন্ট সফটওয়্যার — গাইড', 'category' => 'স্কুল-কলেজ'],
            ['slug' => 'kindergarten-management-software', 'title' => 'কিন্ডারগার্টেন পরিচালনা সফটওয়্যার — গাইড', 'category' => 'কিন্ডারগার্টেন'],
            ['slug' => 'digital-attendance-device-and-mobile', 'title' => 'ডিভাইসসহ ও ডিভাইস ছাড়া ডিজিটাল হাজিরা ও SMS', 'category' => 'হাজিরা'],
            ['slug' => 'fee-due-salary-accounting-guide', 'title' => 'শিক্ষার্থী ফি, বকেয়া, বেতন ও হিসাব-নিকাশ গাইড', 'category' => 'ফি-বকেয়া'],
            ['slug' => 'online-admission-payment-gateway-guide', 'title' => 'অনলাইন ভর্তি ও পেমেন্ট গেটওয়ে সিস্টেম গাইড', 'category' => 'ভর্তি'],
            ['slug' => 'exam-question-ai-assistant-guide', 'title' => 'পরীক্ষা, প্রশ্নপত্র তৈরি ও AI সহায়তা গাইড', 'category' => 'পরীক্ষা-AI'],
            ['slug' => 'eduseba-pricing-cost-breakdown', 'title' => 'EduSeba সফটওয়্যারের দাম ও খরচের বিস্তারিত হিসাব', 'category' => 'সাধারণ'],
        ];

        foreach ($starters as $item) {
            Guide::firstOrCreate(
                ['slug' => $item['slug']],
                [
                    'title' => $item['title'],
                    'category' => $item['category'],
                    'excerpt' => '',
                    'blocks_json' => json_encode([
                        ['type' => 'heading', 'text' => $item['title']],
                        ['type' => 'text', 'text' => ''],
                    ], JSON_UNESCAPED_UNICODE),
                    'faq_json' => json_encode([], JSON_UNESCAPED_UNICODE),
                    'status' => 'draft',
                    'is_featured' => false,
                ]
            );
        }
    }
}
