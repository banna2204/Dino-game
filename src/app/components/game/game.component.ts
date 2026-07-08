import { Component, ElementRef, HostListener, ViewChild } from '@angular/core';
import { Cactus } from '../models/cactus';
import { Dinosaur } from '../models/dinosaur';

@Component({
  selector: 'app-game',
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.css']
})
export class GameComponent {
  imageOne = new Image();
  imageTwo = new Image();
  cactusImageOne = new Image();
  cactusImageTwo = new Image();
  @ViewChild('gameCanvas') canvas!: ElementRef<HTMLCanvasElement>
  ctx!: CanvasRenderingContext2D;
  currentFrame = 0;
  dino = new Dinosaur();
  cactus = new Cactus();
  frameInterval: any;
  cactusVisible : boolean = false;
  score:number = 0;
  spaceCount  :number = 0;

  ngAfterViewInit() {
    this.ctx = this.canvas.nativeElement.getContext('2d')!;

    this.imageOne.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAQdfdbA-pzWjT6q9jNLDI3c2L_UqF3cH_ztukLD6Gug&s=10';
    // this.imageTwo.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAQdfdbA-pzWjT6q9jNLDI3c2L_UqF3cH_ztukLD6Gug&s=10';
    this.cactusImageOne.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7AcMJcp_CrC3cp61iFh2KVbVUVCMYYOtozuGT44-TfQ&s=10';
    this.cactusImageTwo.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7AcMJcp_CrC3cp61iFh2KVbVUVCMYYOtozuGT44-TfQ&s=10';

    this.imageOne.onload = () => {
      this.gameLoop();
    };
  };

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if (event.code === 'Space') {
      if(this.spaceCount % 2 == 0){
        this.startAnimation()
        this.cactusVisible = true;
        this.spaceCount++;
      }else{
        this.stopGame();
        this.spaceCount++;
      }
    }
  }

  @HostListener('window : keyup',['$event'])
  onKeyUp(event : KeyboardEvent){
    if(event.key === 'ArrowUp'){
      event.preventDefault();
      this.dino.jump();
    }
  }

  drawDino() {
    const image = this.currentFrame === 0 ? this.imageOne : this.imageTwo;
    this.ctx.drawImage(image,this.dino.x,this.dino.y,this.dino.width,this.dino.height);
  }

  draw() {
    this.ctx.clearRect(0, 0, 1000, 300);
    this.drawDino();
    this.drawCactus()
  }

  drawCactus() {
    if (!this.cactusVisible) {
      return;
    }
    this.ctx.drawImage(
      this.cactusImageOne,
      this.cactus.x,
      this.cactus.y,
      this.cactus.width,
      this.cactus.height
    );
    if(this.cactus.x <= 0) this.cactus.x = 800;
  }

  update() {
    this.dino.update();
    this.updateCactus(); 
    this.checkCollision();
    if(this.cactusVisible) this.score++;
  }

  updateCactus() {
    if(!this.cactusVisible) return;
    this.cactus.x -= this.cactus.speed;
  }

  gameLoop = () => {
    this.draw();
    this.update()
    requestAnimationFrame(this.gameLoop);
  }

  checkCollision() {
    if (
      this.dino.x + this.dino.width  < this.cactus.x ||
      this.dino.x > this.cactus.x + this.cactus.width ||
      this.dino.y + this.dino.height < this.cactus.y ||
      this.dino.y > this.cactus.y + this.cactus.height
    ) { 
      return;
    }
     this.dino.jump();
  //   this.score = 0;
  //   alert('Game Over');
  //   this.cactus.x = 1000;
  //   this.cactusVisible = false; 
  //  clearInterval(this.frameInterval)
  }

  stopGame(){
    this.cactus.x = this.cactus.x;
    this.cactusVisible = false; 
    clearInterval(this.frameInterval)
  }

  startAnimation() {
    clearInterval(this.frameInterval);
    this.frameInterval = setInterval(() => {
      if (this.currentFrame === 0) {
        this.currentFrame = 1;
      } else {
        this.currentFrame = 0;
      }
    }, 100);
  }
}
