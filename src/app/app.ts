import { AfterViewChecked, AfterViewInit, Component, ElementRef, inject, OnInit, PLATFORM_ID, viewChild } from '@angular/core';
import { Names } from "./names/names";
import { Abilities } from "./abilities/abilities";
import { Job } from "./job/job";
import { JobObj, StartingEquipmentObj } from '../../public/assets/models/valholl-interfaces';
import { Equipment } from "./equipment/equipment";
import { RandomNumber } from './services/random-number';
import { Intro } from './intro/intro';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [Names, Abilities, Job, Equipment, Intro],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit, AfterViewChecked {
  constructor (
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

  rerollAllButtonEl = viewChild.required<ElementRef<HTMLElement>>('rerollAllButton');
  isRerolled: boolean = false;

  ngOnInit(): void {
      this.rerollTexts = this.randomNumberService.shuffle(this.rerollTexts);
      this.rerollText = this.rerollTexts[0];
  }

  ngAfterViewChecked(): void {
    if (window.self !== window.top) {
      this.getCurrentHeight();
    }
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

    window.parent.postMessage({
      height: this.currentHeight,
    }, "*");
  }
}
