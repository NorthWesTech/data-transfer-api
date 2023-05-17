import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common'
import { Observable } from 'rxjs'
import { map } from 'rxjs/operators'

export interface Response<T> {
    data: T
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, Response<T>> {
    intercept(context: ExecutionContext, next: CallHandler): Observable<Response<T>> {
        return next.handle().pipe(map((data) => ({ data })))
    }
}

export class CommonHelper {
    nullAndUndefinedControl(anyValue: any): boolean {
        if (anyValue !== null && anyValue !== undefined && anyValue !== '') return true
        else return false
    }
    generateCode(length: number): string {
        const chars = 'QWERTYUIOPLKJHGFDSAZXCVBNM1234567890'
        let result = ''
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length))
        }
        return result
    }
}
