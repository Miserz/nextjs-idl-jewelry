import { jwtVerify } from 'jose'
import { type NextRequest, NextResponse } from 'next/server'

import { DASHBOARD_URL, PUBLIC_URL } from './config/url.config'
import { Tokens } from './services/auth/auth-token.service'
import { Role } from './shared/types/user.interface'

const secret = new TextEncoder().encode(process.env.JWT_SECRET!)

export async function middleware(request: NextRequest) {
	const refreshToken = request.cookies.get(Tokens.REFRESH_TOKEN)?.value

	const isAuthPage = request.url.includes(PUBLIC_URL.auth())
	const isDashboardPage = request.url.includes(DASHBOARD_URL.home())

	// 1) Для страниц авторизации
	if (isAuthPage) {
		if (refreshToken) {
			return NextResponse.redirect(new URL(PUBLIC_URL.home(), request.url))
		}

		return NextResponse.next()
	}

	// 2) Для dashboard — сначала проверяем, есть ли токен
	if (isDashboardPage) {
		if (!refreshToken) {
			return NextResponse.rewrite(new URL('/404', request.url))
		}

		try {
			const { payload } = await jwtVerify(refreshToken, secret)
			const { role } = payload as { role: string }

			if (role !== Role.ADMIN) {
				return NextResponse.rewrite(new URL('/404', request.url))
			}

			return NextResponse.next()
		} catch {
			return NextResponse.redirect(new URL(PUBLIC_URL.auth(), request.url))
		}
	}

	if (!refreshToken) {
		return NextResponse.redirect(new URL(PUBLIC_URL.auth(), request.url))
	}

	return NextResponse.next()
}

export const config = {
	matcher: ['/account/:path*', '/auth', '/dashboard/:path*']
}
