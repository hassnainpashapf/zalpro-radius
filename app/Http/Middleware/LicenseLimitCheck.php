<?php

namespace App\Http\Middleware;

use Closure;

class LicenseLimitCheck
{
    public function handle($request, Closure $next)
    {
        // License limit check removed
        return $next($request);
    }
}
