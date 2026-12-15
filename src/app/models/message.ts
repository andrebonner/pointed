export class Message {
  id: number;
  content: string;
  style: string;
  dismissed: boolean = false;

  constructor(content, style?) {
    this.id = this.getRandomInt(1, 10);
    this.content = content;
    this.style = style || 'info';
  }

  getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min) + min); //The maximum is exclusive and the minimum is inclusive
  }
}
