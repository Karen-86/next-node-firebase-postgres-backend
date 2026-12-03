import { type Request, type Response, type NextFunction } from "express";
declare function error(err: any, req: Request, res: Response, next: NextFunction): Response<any, Record<string, any>> | undefined;
export default error;
//# sourceMappingURL=error.middleware.d.ts.map