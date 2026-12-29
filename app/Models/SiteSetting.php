<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Cache;

class SiteSetting extends Model
{
    protected $fillable = ['key', 'value'];

    private const CACHE_KEY = 'site_settings_map_v1';
    private static ?array $memoryMap = null;

    public static function get(string $key, mixed $default = null): mixed
    {
        $map = static::allMap();

        return array_key_exists($key, $map) ? $map[$key] : $default;
    }

    public static function set(string $key, mixed $value): void
    {
        static::updateOrCreate(
            ['key' => $key],
            ['value' => is_array($value) ? json_encode($value, JSON_UNESCAPED_UNICODE) : (string) ($value ?? '')]
        );

        static::$memoryMap = null;
        Cache::forget(self::CACHE_KEY);
    }

    public static function allMap(): array
    {
        if (static::$memoryMap !== null) {
            return static::$memoryMap;
        }

        return static::$memoryMap = Cache::remember(
            self::CACHE_KEY,
            3600,
            fn () => static::pluck('value', 'key')->toArray()
        );
    }
}
