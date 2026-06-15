export class Repository {
  constructor(branches = [], dependencies = [], modifiedFiles = []) {
    this.branches = branches;
    this.dependencies = dependencies;
    this.modifiedFiles = modifiedFiles;
  }
}
