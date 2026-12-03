export type AppError = Error & {
    statusCode: number;
    data: unknown;
};
declare const createError: (message: string, status?: number, data?: unknown) => AppError;
export default createError;
//# sourceMappingURL=createError.d.ts.map