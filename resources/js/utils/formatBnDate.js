const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const BN_MONTHS = [
    'জানুয়ারি',
    'ফেব্রুয়ারি',
    'মার্চ',
    'এপ্রিল',
    'মে',
    'জুন',
    'জুলাই',
    'আগস্ট',
    'সেপ্টেম্বর',
    'অক্টোবর',
    'নভেম্বর',
    'ডিসেম্বর',
];

const toBnDigits = (val) => String(val).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);

export function formatBnDate(dateStr) {
    if (!dateStr) return '';
    const m = String(dateStr).match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!m) return String(dateStr).slice(0, 10);
    const year = toBnDigits(m[1]);
    const monthIdx = Number(m[2]) - 1;
    const day = toBnDigits(Number(m[3]));
    const monthName = BN_MONTHS[monthIdx] || m[2];
    return `${day} ${monthName} ${year}`;
}
