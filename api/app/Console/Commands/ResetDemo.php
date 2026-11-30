<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

class ResetDemo extends Command
{
    protected $signature = 'codex:reset-demo';

    protected $description = 'Drop every table and seed the demo data again';

    public function handle(): int
    {
        if (app()->isProduction()
            && in_array('password', [config('codex.demo_password'), config('codex.admin_password')], true)) {
            $this->error('Set DEMO_PASSWORD and ADMIN_PASSWORD before seeding in production.');

            return self::FAILURE;
        }

        $this->call('migrate:fresh', ['--force' => true]);

        return $this->call('db:seed', ['--force' => true]);
    }
}
