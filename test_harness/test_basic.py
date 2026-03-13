import pytest
from app import Ball

def test_ball_initial_position():
    ball = Ball()
    assert ball.x == 50
    assert ball.y == 50

def test_ball_movement():
    ball = Ball()
    ball.move()
    assert ball.x != 50 or ball.y != 50

def test_ball_bounce():
    ball = Ball()
    ball.x = 0
    ball.move()
    assert ball.x > 0
    ball.x = 950
    ball.move()
    assert ball.x < 950
    ball.y = 0
    ball.move()
    assert ball.y > 0
    ball.y = 550
    ball.move()
    assert ball.y < 550