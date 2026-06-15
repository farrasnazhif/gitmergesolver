export class Branch {
  constructor(name, modifiedFiles = [], developer = '') {
    this.name = name;
    this.modifiedFiles = modifiedFiles;
    this.developer = developer;
  }
}
