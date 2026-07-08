export class Dinosaur {
    x = 70;
    y = 250;
    width = 50;
    height = 60;
    velocityY = 0;
    gravity = 0.8;
    jumpForce = -15;
    groundY = 250;
    isJumping = false;

    jump() {
        if (!this.isJumping) {
            this.velocityY = this.jumpForce;
            this.isJumping = true;
        }
    }

    update() {
        if (this.isJumping) {
            this.velocityY += this.gravity;
            this.y += this.velocityY;
            if (this.y >= this.groundY) {
                this.y = this.groundY;
                this.velocityY = 0;
                this.isJumping = false;
            }
        }
    }
}