import type { Request, Response, NextFunction, RequestHandler } from 'express';
declare const asyncHandler: (fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>) => RequestHandler;
export default asyncHandler;
//# sourceMappingURL=asyncHandler.d.ts.map