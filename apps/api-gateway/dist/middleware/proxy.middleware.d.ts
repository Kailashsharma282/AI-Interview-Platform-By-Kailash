import { NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
export declare class AuthProxyMiddleware implements NestMiddleware {
    private proxy;
    use(req: Request, res: Response, next: NextFunction): void;
}
export declare class InterviewProxyMiddleware implements NestMiddleware {
    private proxy;
    use(req: Request, res: Response, next: NextFunction): void;
}
