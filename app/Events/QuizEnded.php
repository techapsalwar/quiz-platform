<?php

namespace App\Events;

use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PresenceChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class QuizEnded implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public $sessionId;

    public $leaderboard;

    public function __construct($sessionId, $leaderboard = [])
    {
        $this->sessionId = $sessionId;
        $this->leaderboard = $leaderboard;
    }

    public function broadcastOn(): array
    {
        return [
            new PresenceChannel('quiz.'.$this->sessionId),
        ];
    }
}
