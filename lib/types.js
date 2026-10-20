/**
 * 定时任务插件的共享类型（host 与 client 两个 program 共用）。
 * 本文件必须零 import：它同时被 host（tsconfig.json）与 client
 * （tsconfig.client.json）编译，任何运行时导入都会污染另一面的声明合并。
 */
export {};
