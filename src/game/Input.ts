
import * as THREE from 'three';
import { vector } from '@/utils/math';

export class Input {
     isDrawing: boolean = false;
     points: { x: number, y: number }[] = [];
     currentStroke: { x: number, y: number }[] = [];
     canvas: HTMLCanvasElement;
     callback: (spell: string) => void;

     constructor(canvas: HTMLCanvasElement, callback: (spell: string) => void) {
          this.canvas = canvas;
          this.callback = callback;

          this.onMouseDown = this.onMouseDown.bind(this);
          this.onMouseMove = this.onMouseMove.bind(this);
          this.onMouseUp = this.onMouseUp.bind(this);
          this.onTouchStart = this.onTouchStart.bind(this);
          this.onTouchMove = this.onTouchMove.bind(this);
          this.onTouchEnd = this.onTouchEnd.bind(this);

          this.addListeners();
     }

     addListeners() {
          this.canvas.addEventListener('mousedown', this.onMouseDown);
          window.addEventListener('mousemove', this.onMouseMove);
          window.addEventListener('mouseup', this.onMouseUp);

          this.canvas.addEventListener('touchstart', this.onTouchStart, { passive: false });
          window.addEventListener('touchmove', this.onTouchMove, { passive: false });
          window.addEventListener('touchend', this.onTouchEnd);
     }

     removeListeners() {
          this.canvas.removeEventListener('mousedown', this.onMouseDown);
          window.removeEventListener('mousemove', this.onMouseMove);
          window.removeEventListener('mouseup', this.onMouseUp);

          this.canvas.removeEventListener('touchstart', this.onTouchStart);
          window.removeEventListener('touchmove', this.onTouchMove);
          window.removeEventListener('touchend', this.onTouchEnd);
     }

     getPoint(e: MouseEvent | TouchEvent) {
          const event = (e as TouchEvent).touches ? (e as TouchEvent).touches[0] : (e as MouseEvent);
          const rect = this.canvas.getBoundingClientRect();
          return {
               x: (event.clientX - rect.left) / rect.width * 2 - 1,
               y: -((event.clientY - rect.top) / rect.height) * 2 + 1
          };
     }

     onMouseDown(e: MouseEvent) {
          this.isDrawing = true;
          this.points = [];
          this.currentStroke = [];
          this.addPoint(this.getPoint(e));
     }

     onMouseMove(e: MouseEvent) {
          if (!this.isDrawing) return;
          this.addPoint(this.getPoint(e));
     }

     onMouseUp(e: MouseEvent) {
          if (!this.isDrawing) return;
          this.isDrawing = false;
          this.recognize();
     }

     onTouchStart(e: TouchEvent) {
          e.preventDefault();
          this.isDrawing = true;
          this.points = [];
          this.currentStroke = [];
          this.addPoint(this.getPoint(e));
     }

     onTouchMove(e: TouchEvent) {
          e.preventDefault();
          if (!this.isDrawing) return;
          this.addPoint(this.getPoint(e));
     }

     onTouchEnd(e: TouchEvent) {
          if (!this.isDrawing) return;
          this.isDrawing = false;
          this.recognize();
     }

     addPoint(point: { x: number, y: number }) {
          this.points.push(point);
          this.currentStroke.push(point);
     }

     recognize() {
          if (this.points.length < 5) return;

          // Simple recognition logic (Placeholder for complex §1 algorithm)
          // Detect horizontal line (-)
          // Detect V shape
          // Detect Circle (O)

          const start = this.points[0];
          const end = this.points[this.points.length - 1];
          const mid = this.points[Math.floor(this.points.length / 2)];

          const dist = Math.sqrt(Math.pow(end.x - start.x, 2) + Math.pow(end.y - start.y, 2));

          // Very basic heuristics
          if (dist > 0.5 && Math.abs(start.y - end.y) < 0.2) {
               // Horizontal-ish
               console.log("Recognized: FIRE");
               this.callback('fire');
          } else if (start.y > mid.y && end.y > mid.y && Math.abs(start.x - end.x) < 0.3) {
               // V shape
               console.log("Recognized: ARCANE");
               this.callback('arcane');
          } else {
               // Default fallback for testing
               console.log("Recognized: ARCANE (Fallback)");
               this.callback('arcane');
          }
     }
}
