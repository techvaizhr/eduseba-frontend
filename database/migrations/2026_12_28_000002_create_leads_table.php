<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('leads', function (Blueprint $table) {
            $table->id();
            $table->string('name', 150);
            $table->string('institution_name', 200)->nullable();
            $table->string('phone', 40);
            $table->string('email', 150)->nullable();
            $table->string('student_count', 50)->nullable();
            $table->string('plan_interest', 100)->nullable();
            $table->text('message')->nullable();
            $table->string('status', 30)->default('new'); // new | contacted | converted | archived
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('leads');
    }
};
