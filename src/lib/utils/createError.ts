export type AppError = Error & {
  statusCode: number;
  data: unknown;
};

const createError = (message: string, status: number = 400, data: unknown = null): AppError => {
  const err = new Error(message) as AppError;

  err.statusCode = status;
  err.data = data;

  return err;
};

export default createError;
