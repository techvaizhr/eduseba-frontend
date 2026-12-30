<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lead extends Model
{
    protected $fillable = [
        'name',
        'institution_name',
        'institution_type',
        'phone',
        'email',
        'student_count',
        'plan_interest',
        'message',
        'status',
        'notes',
    ];
}
