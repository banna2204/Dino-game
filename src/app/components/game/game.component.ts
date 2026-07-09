import { Component, ElementRef, HostListener, ViewChild, OnInit, AfterViewInit } from '@angular/core';
import { Cactus } from '../models/cactus';
import { Dinosaur } from '../models/dinosaur';

@Component({
  selector: 'app-game',
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.css']
})
export class GameComponent implements OnInit, AfterViewInit {
  @ViewChild('gameCanvas') canvas!: ElementRef<HTMLCanvasElement>;
  ctx!: CanvasRenderingContext2D;
  CricketImage = new Image();
  dinosourImage = new Image()
  imageTwo = new Image();
  currentFrame = 0;
  dino = new Dinosaur();
  frameInterval: any;
  isGameOver = false;
  cactuses: Cactus[] = [];
  stumpImage = new Image();
  cactusImage = new Image()
  score: number = 0;
  isPaused = false;
  color: string = '#000000';
  lives : number = 48;
  modeValue : string = ''
  image = new Image();
  TargetImage = new Image();

  ngOnInit() {
    setInterval(() => {
      let randomColor = '#';
      const letters = '0123456789ABCDEF';
      for (let i = 0; i < 6; i++) {
        randomColor += letters[Math.floor(Math.random() * 16)];
      }
      this.color = randomColor;
    }, 1000);
  }

  ngAfterViewInit() {
    this.ctx = this.canvas.nativeElement.getContext('2d')!;

    this.CricketImage.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAQdfdbA-pzWjT6q9jNLDI3c2L_UqF3cH_ztukLD6Gug&s=10';
    this.dinosourImage.src = 'https://doodlejump24.io/data/image/dinosaur-game.png'
    this.stumpImage.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7AcMJcp_CrC3cp61iFh2KVbVUVCMYYOtozuGT44-TfQ&s=10';
    this.cactusImage.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRU8YWApLEdPTQYhGKcAr-f9LdUUe49aamskrvZooqYeA&s=10'

    this.image = this.modeValue == 'cricket' ? this.CricketImage : this.dinosourImage;
    this.TargetImage = this.modeValue == 'cricket' ? this.stumpImage : this.cactusImage;

    this.image.onload = () => {
      this.createCactus(); 
      this.startAnimation();
      this.gameLoop();
    };
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if (event.code === 'Space') {
      event.preventDefault();
      this.isPaused = !this.isPaused;
    }
    if (event.key === 'ArrowUp' && !this.isPaused && !this.isGameOver) {
      this.dino.jump();
      if (!this.isGameOver) this.score++;
    }
  }

  onModeChange(mode:any){
    const confirmMode = confirm('Are you sure? you want to change play mode?')
    if(confirmMode){
      this.modeValue = mode.value;
      this.image = this.modeValue == 'cricket' ? this.CricketImage : this.dinosourImage;
      this.TargetImage = this.modeValue == 'cricket' ? this.stumpImage : this.cactusImage;
      this.restartGame();
    } 
  }

  drawDino() {
    this.image = this.currentFrame === 0 ? this.image : this.imageTwo;
    this.ctx.drawImage(this.image, this.dino.x, this.dino.y, this.dino.width, this.dino.height);
  }

  createCactus() {
    this.cactuses = [
      new Cactus(900),
      new Cactus(1400),
      new Cactus(1900)
    ];
  }

  draw() {
    this.ctx.clearRect(0, 0, 1000, 300);
    this.drawDino();
    this.drawCactus();
  }

  drawCactus() {
    for (const cactus of this.cactuses) {
      this.ctx.drawImage(
        this.TargetImage,
        cactus.x,
        cactus.y,
        cactus.width,
        cactus.height
      );
    }
  }

  update() {
    this.dino.update();
    this.updateCactus();
    this.checkCollision();
    // if (!this.isGameOver) this.score++;
  }

  updateCactus() {
    for (const cactus of this.cactuses) {
      cactus.x -= cactus.speed;
      if (cactus.x + cactus.width < 0) {
        cactus.x = 1000;
      }
    }
  }

  gameLoop = () => {
    this.image = this.modeValue == 'cricket' ? this.CricketImage : this.dinosourImage;
    this.TargetImage = this.modeValue == 'cricket' ? this.stumpImage : this.cactusImage;
    if (!this.isPaused && !this.isGameOver) {
      this.update();
      this.draw();
    }
    requestAnimationFrame(this.gameLoop);
  }

  checkCollision() {
    for (const cactus of this.cactuses) {
        const isColliding =
          this.dino.x < cactus.x + cactus.width &&
          this.dino.x + this.dino.width > cactus.x &&
          this.dino.y < cactus.y + cactus.height &&
          this.dino.y + this.dino.height > cactus.y;
          if (isColliding) {
            this.gameOver();
            return;
            // this.dino.jump();
        }
    }
  }

  gameOver() {
    this.lives -= 1 ;
    if(this.lives == 0){
      this.isGameOver = true;
      clearInterval(this.frameInterval);
       setTimeout(() => {
        alert('Game Over');
        this.restartGame();
      }, 10);
    }
  }

  restartGame() {
    this.lives = 48;
    this.isGameOver = false;
    this.score = 0;
    this.currentFrame = 0;
    this.dino = new Dinosaur();
    this.cactuses = [];
    this.createCactus();
    this.startAnimation();
  }

  startAnimation() {
    clearInterval(this.frameInterval);
    this.frameInterval = setInterval(() => {
      if (!this.isPaused && !this.isGameOver) {
        this.currentFrame = this.currentFrame === 0 ? 1 : 0;
      }
    }, 100);
  }
}