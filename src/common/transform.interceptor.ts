import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from "@nestjs/common";
import { map, Observable, timestamp } from "rxjs";
import * as http from 'http';

@Injectable()
export class TransformInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
    
    const response = context.switchToHttp().getResponse();

    return next.handle().pipe(
      map(data => ({
        status: response.statusCode,
        statusText: http.STATUS_CODES[response.statusCode] || 'Unknown Status',
        timestamp: new Date().toISOString(),
        data,
      })),
    );
  }
}