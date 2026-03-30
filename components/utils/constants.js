export const STORAGE_PACE = "app_storage_space";

export class Task {
    constructor(title) {
        this.id = Date.now();
        this.category = "";
        this.createdAt = Date.now();
        this.pending = false;
        this.completed = false;
        this.completeAt = "";
        this.title = title;
    }
}
