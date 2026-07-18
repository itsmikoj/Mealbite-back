import { Response } from "express";

export interface IApiResponse<T = unknown> {
	success: boolean;
	data?: T;
	message?: string;
	error?: string;
	errors?: Record<string, string[]>;
	meta?: PaginationMeta;
}

export interface PaginationMeta {
	page: number;
	limit: number;
	total: number;
	totalPages: number;
}

class ApiResponse {
	static success<T>(res: Response, data: T, statusCode = 200): void {
		const response: IApiResponse<T> = {
			success: true,
			data,
		};
		res.status(statusCode).json(response);
	}

	static created<T>(res: Response, data: T): void {
		this.success(res, data, 201);
	}

	static noContent(res: Response): void {
		res.status(204).send();
	}

	static error(res: Response, message: string, statusCode = 500, errors?: Record<string, string[]>): void {
		const response: IApiResponse = {
			success: false,
			error: message,
			...(errors ? { errors } : {}),
		};
		res.status(statusCode).json(response);
	}

	static badRequest(res: Response, message: string): void {
		this.error(res, message, 400);
	}

	static unauthorized(res: Response, message = "Unauthorized"): void {
		this.error(res, message, 401);
	}

	static forbidden(res: Response, message = "Forbidden"): void {
		this.error(res, message, 403);
	}

	static notFound(res: Response, message = "Not found"): void {
		this.error(res, message, 404);
	}

	static paginated<T>(res: Response, data: T[], meta: PaginationMeta): void {
		const response: IApiResponse<T[]> = {
			success: true,
			data,
			meta,
		};
		res.status(200).json(response);
	}
}

export const response = ApiResponse;
