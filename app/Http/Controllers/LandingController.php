<?php

namespace App\Http\Controllers;

use App\Models\Lead;
use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Inertia\Inertia;

class LandingController extends Controller
{
    public function index()
    {
        return Inertia::render('Home', [
            'settings' => SiteSetting::allMap(),
        ]);
    }

    public function submitLead(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:150',
            'institution_name' => 'nullable|string|max:200',
            'phone' => 'required|string|max:40',
            'email' => 'nullable|email|max:150',
            'student_count' => 'nullable|string|max:50',
            'plan_interest' => 'nullable|string|max:100',
            'message' => 'nullable|string|max:2000',
        ], [
            'name.required' => 'আপনার নাম লিখুন।',
            'phone.required' => 'মোবাইল নম্বর অবশ্যই দিতে হবে।',
        ]);

        Lead::create($validated);

        return back()->with('success', 'আপনার তথ্য সফলভাবে পাঠানো হয়েছে! আমাদের টিম শীঘ্রই আপনার সাথে যোগাযোগ করবে।');
    }
}
