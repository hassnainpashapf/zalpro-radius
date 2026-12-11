<?php

namespace App\Http\Middleware;

use Closure;

class ValidLicense
{
    public function handle($request, Closure $next)
    {
        // License check removed
        return $next($request);
    }
}
