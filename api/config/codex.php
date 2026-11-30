<?php

return [
    // Closed on the public demo: only seeded accounts can sign in
    'registration_enabled' => env('REGISTRATION_ENABLED', true),

    'demo_password'  => env('DEMO_PASSWORD', 'password'),
    'admin_password' => env('ADMIN_PASSWORD', env('DEMO_PASSWORD', 'password')),

    // Public demo: a one-click sign-in to this seeded account, whose password cannot be changed
    'demo_login'   => env('DEMO_LOGIN_ENABLED', false),
    'demo_account' => env('DEMO_ACCOUNT', 'nuria.ferrer@jaumebalmes.net'),
];
