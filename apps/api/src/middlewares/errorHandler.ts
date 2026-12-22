import type { NextFunction, Request, Response } from 'express';

export interface HttpError extends Error {
  statusCode?: number;
  status?: number;
  details?: unknown;
}

export interface ErrorResponse {
  error: string;
  details?: unknown;
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (res.headersSent) {
    _next(err);
    return;
  }

  const rawStatus =
    typeof err === 'object' && err !== null
      ? ((err as HttpError).statusCode ?? (err as HttpError).status)
      : undefined;

  const statusCode =
    typeof rawStatus === 'number' && Number.isInteger(rawStatus) && rawStatus >= 400 && rawStatus <= 599
      ? rawStatus
      : 500;

  if (statusCode >= 500) {
    console.error(err);

    if (process.env.NODE_ENV === 'production') {
      res.status(statusCode).json({ error: 'Erro interno do servidor' });
      return;
    }

    const payload: ErrorResponse = {
      error: err instanceof Error && err.message ? err.message : 'Erro interno do servidor',
      ...(err instanceof Error && err.stack ? { details: { stack: err.stack } } : {}),
    };

    res.status(statusCode).json(payload);
    return;
  }

  const details =
    typeof err === 'object' && err !== null && 'details' in err
      ? (err as HttpError).details
      : undefined;

  const payload: ErrorResponse = {
    error: err instanceof Error && err.message ? err.message : 'Requisição inválida',
  };

  if (details !== undefined) {
    payload.details = details;
  }

  res.status(statusCode).json(payload);
}
