import { AfterViewChecked, AfterViewInit, Component, ElementRef, inject, OnInit, PLATFORM_ID, viewChild } from '@angular/core';
import { Names } from "./names/names";
import { Abilities } from "./abilities/abilities";
import { Job } from "./job/job";
import { JobObj, StartingEquipmentObj } from '../../public/assets/models/valholl-interfaces';
import { Equipment } from "./equipment/equipment";
import { RandomNumber } from './services/random-number';
import { Intro } from './intro/intro';
import { isPlatformBrowser } from '@angular/common';
import { interval, takeUntil, timer } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [Names, Abilities, Job, Equipment, Intro],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit, AfterViewChecked, AfterViewInit {
  constructor (
    private elementRef: ElementRef,
    private randomNumberService: RandomNumber
  ) {}
  triggerReroll: boolean = false;
  currentJob: JobObj = {} as JobObj;
  currJobStartEquip: StartingEquipmentObj[] = [];
  showRolls: boolean = false;

  rerollTexts: string[] = [
    'SEND THIS ONE TO VALHOLL',
    'SEND THIS ONE TO HEL',
    'THIS ONE HAS SUNG THEIR LAST SAGA',
    'ODIN AWAITS THIS ONE',
    'THE VALKRIES COME FOR THIS ONE'
  ];

  rerollText: string = '';
  currentHeight: number = 0;

  private platformId = inject(PLATFORM_ID);
  rerollAllButtonEl = viewChild.required<ElementRef<HTMLElement>>('rerollAllButton');
  isRerolled: boolean = false;

  isFirefox = isPlatformBrowser(this.platformId) && 
    navigator.userAgent.toLowerCase().includes('firefox');

  ngOnInit(): void {
      this.rerollTexts = this.randomNumberService.shuffle(this.rerollTexts);
      this.rerollText = this.rerollTexts[0];
  }

  ngAfterViewChecked(): void {
    if (window.self !== window.top) {
      this.getCurrentHeight();
      // if (this.isFirefox && !this.isRerolled) {
      //   setTimeout(() => {
      //       this.rerollAllButtonEl().nativeElement.click();
      //       this.isRerolled = !this.isRerolled;
      //   }, 4600);
      // }
    }
  }

  ngAfterViewInit(): void {
            //         interval(1000).pipe(takeUntil(timer(4600))).subscribe({
            //   next: (count) => {
            //     console.log(count);
            //     this.rerollAllButtonEl().nativeElement.click();
            //   }
            // });
  }

  getNewJob(currJob: JobObj) {
    this.currentJob = currJob;
    this.currJobStartEquip = currJob.startingEquipment;
  }

  rerollAll() {
    const currIndex = this.rerollTexts.indexOf(this.rerollText);
    this.rerollText = currIndex + 1 === this.rerollTexts.length ? this.rerollTexts[0] : this.rerollTexts[currIndex + 1];
    this.triggerReroll = !this.triggerReroll;
  }

  print() {
    window.print();
  }

  private getCurrentHeight() {
    const zerkElement = document.getElementById('zerk-layout');
    zerkElement!.style.height = 'auto';
    this.currentHeight = zerkElement?.scrollHeight ? zerkElement.scrollHeight : this.currentHeight;
    console.log(this.currentHeight);

    window.parent.postMessage({
      height: this.currentHeight,
    }, "*");
  }
}
