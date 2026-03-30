/*
HELPERS FILE

Contain helper functions that don't depend on React or wich are not managed by React
*/

/* Wrapper class, that gather all helpers functions to provide a unique namespace for all functions,
and avoid name collision with other named functions */

import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_PACE } from "./constants";


export class Helpers {

    static calculatePercent = (base, value) => {

        const percent = Math.round((value * 100) / base);
        return isNaN(percent) ? "0" : percent;
    };

    static checkType(type, value) {

        if (typeof type !== "string") return;
        if (type === "array") return Array.isArray(value);

        return typeof value === type;
    }

    static compareInCaseInsensitive = (string, searchTerm) => {

        if (!Helpers.checkType("string", string)) return;
        if (!Helpers.checkType("string", searchTerm)) return;

        return (string.match(new RegExp(searchTerm, "gi")) || []).length > 0;
    }

    static filterTaskList(taskList, filterCriteria = "all") {

        switch (filterCriteria) {
            case "completed":
                return taskList.filter((task) => task.completed);
            case "pending":
                return taskList.filter((task) => task.pending);
            case "remaining":
                return taskList.filter((task) => (!task.completed && !task.pending));
            default:
                return taskList;
        }
    }

    static getProperDate(timestamp) {

        const d = new Date(timestamp);

        return {
            day: d.getDay(),
            date: d.getDate(),
            month: d.getMonth(),
            year: d.getFullYear(),
            hours: d.getHours(),
            minutes: d.getMinutes(),

            toString() {

                const months = [
                    "Jan",
                    "Feb",
                    "Mar",
                    "Apr",
                    "May",
                    "Jun",
                    "Jul",
                    "Aug",
                    "Sep",
                    "Oct",
                    "Nov",
                    "Dec",
                ];

                const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

                return (
                    `${this.date} ${days[this.day]} ${months[this.month]} ${Helpers.padNumber(this.hours)}:${Helpers.padNumber(this.minutes)}
                    `
                );
            },
        };
    }

    static initTaskListManager() {

        return new TaskListManager();
    }

    static padNumber(num) {
        return num.toString().toString().padStart(2, "0");
    }

    static provideStats(tasksList) {

        const totalTasksNumber = tasksList.length;
        const completedTasksNumber = tasksList.filter((t) => t.completed === true).length;
        const pendingTasksNumber = tasksList.filter((t) => t.pending === true).length;
        const remainingTasksNumber = totalTasksNumber - completedTasksNumber - pendingTasksNumber;

        return [
            [
                {
                    tip: "Completed",
                    value: completedTasksNumber,
                    percent: Helpers.calculatePercent(totalTasksNumber, completedTasksNumber),
                },
                {
                    tip: "Pending",
                    value: pendingTasksNumber,
                    percent: Helpers.calculatePercent(totalTasksNumber, pendingTasksNumber),
                },
                {
                    tip: "Remaining",
                    value: remainingTasksNumber,
                    percent: Helpers.calculatePercent(totalTasksNumber, remainingTasksNumber),
                }
            ],
            totalTasksNumber
        ];
    }
    static async writeToLocalStorage(data) {

        try {
            await AsyncStorage.setItem(STORAGE_PACE, JSON.stringify(data))
        } catch (e) {
            console.error(e.message);
        }
    }

}

export class TaskListManager {

    constructor() {
        this.tasks = [];
        this.hasLoaded = false;
    }

    async fetchTasks() {

        try {
            const l = await AsyncStorage.getItem(STORAGE_PACE) || "[]";
            return JSON.parse(l);
        } catch (e) {
            throw e
        }
    }

    async findTaskIndex(task) {

        await this.loadIfNotOpen();
        const taskIndex = this.tasks.findIndex((t) => t.id === task.id);
        return taskIndex;
    }

    async createTask(task) {

        await this.loadIfNotOpen();
        this.tasks.push(task);
        await this.save();
    }

    async updateTask(task) {

        await this.loadIfNotOpen();
        const taskIndex = await this.findTaskIndex(task);
        this.tasks[taskIndex] = task;
        await this.save();
    }

    async deleteTask(task) {

        await this.loadIfNotOpen();
        const taskIndex = await this.findTaskIndex(task);
        this.tasks.splice(taskIndex, 1);
        await this.save();
    }

    async save() {

        await Helpers.writeToLocalStorage(this.tasks);
    }
    async loadIfNotOpen() {

        if (!this.hasLoaded) {
            await this.load();
        }
    }
    async load() {

        this.tasks = await this.fetchTasks();
    }

}