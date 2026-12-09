export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface VerifyKycInput {
	/** 촬영 세션 서명(/rest/kyc_session 발급 → /rest/kyc_seal 서명) */
	session: string;
	/** 얼굴 일치 기준 점수 (범위: 0.2 ~ 0.8, 기본값 0.4) */
	threshold?: number;
	/** document_image_url */
	document_image_url?: string;
	/** face_video_url */
	face_video_url?: string;
	/** face_image_url */
	face_image_url?: string;
}
/** eKYC 본인확인 */
export function verifyKyc(input: VerifyKycInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	verifyKyc(input: VerifyKycInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof verifyKyc;
export default main;
