<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Habits extends Model
{
    protected $fillable = [
        'title',
        'description',
        'frequency',
        'status',
        'start_date',
    ];

    // Automatically cast the data to their proper object types.
    // For example, instead of showing start_date as a string, it will be a Date (Carbon) object.
    protected $casts = [
        'start_date' => 'date'
    ];
}
