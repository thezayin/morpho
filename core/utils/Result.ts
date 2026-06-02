export type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export function Success<T>(value: T): Result<T, never> {
  return { ok: true, value };
}

export function Failure<E>(error: E): Result<never, E> {
  return { ok: false, error };
}